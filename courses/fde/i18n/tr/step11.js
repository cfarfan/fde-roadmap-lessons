// Türkçe: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt mu, RAG mi, fine-tune mu?",
    "summary": "Özelleştirme merdivenini basamak basamak tırman ve fine-tuning'in ne zaman doğru tercih olduğunu öğren.",
    "nodes": {
      "cust": {
        "label": "Hasar ops lideri",
        "sub": "\"40k mektubumuzla bir model fine-tune edin\""
      },
      "r1": {
        "label": "Basamak 1: Prompting",
        "sub": "talimatlar + 5 örnek mektup",
        "tag": "saatler"
      },
      "r2": {
        "label": "Basamak 2: RAG",
        "sub": "güncel poliçe maddelerini getir",
        "tag": "günler"
      },
      "r3": {
        "label": "Basamak 3: Fine-tune",
        "sub": "şirket üslubunu öğret",
        "tag": "haftalar"
      },
      "out": {
        "label": "Ret mektubu taslağı",
        "sub": "doğru format %78",
        "tag": "çıktı"
      },
      "data": {
        "label": "Eğitim çiftleri",
        "sub": "3,000 seçilmiş, 300 ayrılmış"
      },
      "evals": {
        "label": "Regresyon eval'leri",
        "sub": "mektuplar + genel görevler"
      }
    },
    "edges": {
      "c-r1": "buradan başla",
      "r1-r2": "yanlış bilgi?",
      "r2-r3": "yanlış davranış?",
      "d-r3": "eğit",
      "r3-ev": "test et"
    },
    "steps": [
      {
        "title": "Müşteri fine-tuning istiyor",
        "text": [
          "Bir sağlık sigortacısı hasar ret mektuplarını elle yazıyor. Hasar lideri diyor ki: \"40,000 eski mektubumuz var. Onlarla bir model fine-tune edin.\"",
          "Fine-tuning çoğu zaman müşterilerin ilk istediği ve senin en son başvurman gereken şeydir. İşin, onların aslında hangi sorunu yaşadığını bulmak."
        ],
        "takeaway": "\"Fine-tune et\" isteğine bir şartname değil, teşhis edilecek bir belirti gibi yaklaş.",
        "metrics": [
          {
            "label": "Arşivdeki mektup",
            "value": "40,000"
          },
          {
            "label": "Poliçe güncellemesi",
            "value": "aylık"
          }
        ]
      },
      {
        "title": "Basamak 1: örnekli iyi bir prompt",
        "text": [
          "En ucuz basamakla başla: net talimatlar artı prompt'ta beş örnek mektup (<b>few-shot</b>). Bir öğleden sonra sürer ve hiçbir şeyin eğitilmesi gerekmez.",
          "200 test hasarında taslakların %78'i doğru bölümlere ve kodlara sahip. Fena değil, ama prompt 1,800 token uzunluğunda ve kaçanları elle düzeltmek pahalı."
        ],
        "metrics": [
          {
            "label": "Doğru format",
            "value": "%78"
          },
          {
            "label": "Prompt boyutu",
            "value": "1,800 tok"
          }
        ],
        "flows": [
          "hasar",
          "taslak"
        ]
      },
      {
        "title": "Basamak 2: yanlış bilgi bir RAG sorunudur",
        "text": [
          "Hataları ayıkla. Bazı mektuplar geçen ay değişen bir poliçe maddesine atıf yapıyor. Bu eksik <em>bilgi</em>dir ve fine-tuning kötü bir çözümdür: ağırlıklara gömülen bilgiler bir sonraki poliçe güncellemesinde <b>bayatlar</b>.",
          "Bunun yerine güncel maddeleri istek anında getir. Artık bilgiler doğru, ama şirket üslubu hâlâ bazen tutuyor bazen tutmuyor."
        ],
        "subs": {
          "out": "bilgi doğru, format %81"
        },
        "metrics": [
          {
            "label": "Yanlış madde atfı",
            "value": "%9 → %1"
          },
          {
            "label": "Doğru format",
            "value": "%81"
          }
        ],
        "flows": [
          "?",
          "maddeler"
        ]
      },
      {
        "title": "Basamak 3: davranış için fine-tune",
        "text": [
          "Kalan hatalar <em>davranış</em>la ilgili: ton, bölüm sırası, tam ret kodları. Fine-tuning tam olarak bunda iyidir, çünkü modelin ne bildiğini değil, <b>nasıl yazdığını değiştirir</b>.",
          "Fine-tuning'den sonra model uzun prompt olmadan formata uyar; bu da her istekte maliyeti ve latency'yi düşürür."
        ],
        "subs": {
          "out": "bilgi + format doğru %97"
        },
        "metrics": [
          {
            "label": "Doğru format",
            "value": "%97"
          },
          {
            "label": "Prompt boyutu",
            "value": "250 tok"
          }
        ],
        "flows": [
          "?",
          "taslak"
        ]
      },
      {
        "title": "Sonuca veri karar verir",
        "text": [
          "Buradaki fine-tuning <b>instruction tuning</b>'dir: <em>girdi</em> (hasar bilgileri + getirilen maddeler) ve <em>ideal mektup</em> çiftleri. 40,000 eski mektubun çoğu güncel değil ya da tutarsız, bu yüzden ekip 3,000 iyi mektup seçiyor.",
          "300 çift ayrılır ve asla eğitimde kullanılmaz. Modelin daha iyi olduğunu onlarla kanıtlayacaksın."
        ],
        "flows": [
          "çiftler"
        ],
        "callout": "3,000 temiz örnek 40,000 dağınık örneği yener"
      },
      {
        "title": "Modelin neyi unuttuğunu kontrol et",
        "text": [
          "Dar bir görevde eğitmek diğerlerini aşındırabilir. Buna <b>catastrophic forgetting</b> denir: ayarlanmış model artık İspanyolca mektupları kötü yazıyor ve alışılmadık talimatları yok sayıyor.",
          "Görev eval'lerinin yanında genel eval'ler de çalıştır, eğitime yaklaşık %10 genel örnek karıştır ve her yeniden eğitimde tekrar kontrol et. Continual learning tek seferlik bir iş değil, bir süreçtir."
        ],
        "metrics": [
          {
            "label": "Görev eval'leri",
            "value": "%97"
          },
          {
            "label": "İspanyolca mektuplar",
            "value": "%88 → %71"
          }
        ],
        "flows": [
          "çalıştır"
        ]
      },
      {
        "title": "Son şekil: RAG + ayarlanmış bir model",
        "text": [
          "Yayına çıkan sistem ikisini de kullanıyor: güncel bilgiyi RAG, davranışı fine-tune edilmiş model sağlıyor. Her basamak farklı bir sorunu çözdü.",
          "Tutarlı bir üslup ya da formata, yüksek hacimde daha kısa bir prompt'a ya da büyük bir modelle eşleşen küçük bir modele ihtiyacın olduğunda fine-tune et. Değişen bilgileri eklemek için fine-tune etme."
        ],
        "takeaway": "Bilgi → RAG. Davranış → fine-tuning. Her zaman önce prompt'u dene.",
        "flows": [
          "bilgi",
          "üslup"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir perakendeci diyor ki: \"Fiyatlar her hafta değişiyor. Modeli fiyatlarımızı bilsin diye fine-tune edin.\" Ne önerirsin?",
        "options": [
          "Yeni fiyat listesiyle her hafta fine-tune et",
          "Fiyatları istek anında katalogdan getir (RAG ya da bir tool call)",
          "Daha büyük bir learning rate ile bir kez fine-tune et",
          "Daha büyük bir model kullan, fiyatları bilir"
        ],
        "why": "Fiyatlar değişen bilgilerdir. Gerektiğinde getir; geçen hafta eğitilmiş ağırlıklar zaten bayat."
      },
      {
        "q": "Hangi durum fine-tuning'i en çok değerli kılar?",
        "options": [
          "Modelde geçen ayın poliçe değişiklikleri eksik ve bunlar cevapların üçte birini etkiliyor",
          "Kullanıcılar her cevabın geldiği kaynak dokümana atıf yapmasını istiyor",
          "Katı bir çıktı formatı 2,000 token'lık bir prompt'la %80 tutturuluyor, günde 50,000 istek var ve binlerce iyi örnek mevcut",
          "Müşterinin 40,000 dokümanı var ve modelin hepsini bilmesini istiyor"
        ],
        "why": "İyi örneklerin mevcut olduğu, yüksek hacimde tutarlı davranış klasik vakadır. Diğer seçenekler bilgi ya da atıf sorunlarıdır."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA ve QLoRA: tek GPU'da fine-tuning",
    "summary": "Büyük modeli dondur, iki ince matris eğit ve 8B'lik bir fine-tune'u 24 GB'a sığdır.",
    "nodes": {
      "x": {
        "label": "Katman girdisi x",
        "sub": "token başına 4,096 sayı"
      },
      "W": {
        "label": "Temel ağırlıklar W",
        "sub": "4,096 × 4,096, eğitilebilir"
      },
      "A": {
        "label": "A: sıkıştır",
        "sub": "4,096 → 16",
        "tag": "adapter"
      },
      "B": {
        "label": "B: genişlet",
        "sub": "16 → 4,096",
        "tag": "adapter"
      },
      "sum": {
        "label": "Katman çıktısı",
        "sub": "W·x"
      },
      "gpu": {
        "label": "Tek GPU",
        "sub": "24 GB bellek"
      },
      "files": {
        "label": "Adapter dosyaları",
        "sub": "NDA · kira · M&A, her biri ~80 MB"
      }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rank 16",
      "B-s": "+ B·A·x",
      "f-B": "tak"
    },
    "steps": [
      {
        "title": "Veri dışarı çıkamaz ve tek bir GPU var",
        "text": [
          "Bir hukuk bürosu, sözleşmelerden madde çıkarmak için ayarlanmış 8 milyar parametreli açık bir model istiyor. Sözleşmeler ağlarından çıkamaz ve ML makinelerinde tek bir 24 GB GPU var.",
          "<b>Tam bir fine-tune</b> her ağırlığı günceller ve her biri için optimizer state tutar: parametre başına kabaca 16 bayt, yani yaklaşık 128 GB. Sığmaz."
        ],
        "subs": {
          "gpu": "~128 GB gerek, 24 var"
        },
        "metrics": [
          {
            "label": "Eğitilebilir parametre",
            "value": "8 B"
          },
          {
            "label": "Gereken bellek",
            "value": "≈ 128 GB"
          }
        ]
      },
      {
        "title": "Temel modeli dondur",
        "text": [
          "<b>LoRA'nın (Low-Rank Adaptation)</b> ardındaki fikir: bir görevin ihtiyaç duyduğu değişiklik, modelin zaten bildiği her şeye kıyasla küçüktür. O yüzden orijinal ağırlıkları olduğu gibi bırak.",
          "Dondurulmuş ağırlıkların gradient'e ve optimizer state'e ihtiyacı yoktur; belleğin çoğu zaten oraya gidiyordu."
        ],
        "subs": {
          "W": "4,096 × 4,096, donmuş"
        },
        "flows": [
          "x",
          "W·x"
        ]
      },
      {
        "title": "Değişikliği iki ince matrisle öğren",
        "text": [
          "Dondurulmuş her katmanın yanına iki küçük matris ekle: <b>A</b> girdiyi 16 sayıya sıkıştırır, <b>B</b> onu geri genişletir. Çarpımları B·A, normal çıktıya eklenen öğrenilmiş düzeltmedir.",
          "Bu katman için bu, 16.7 milyon yerine 131,000 eğitilebilir sayı demek; %1'in altında. Tüm modelde 8 milyar yerine yaklaşık 40 milyon."
        ],
        "subs": {
          "sum": "W·x + B·A·x"
        },
        "metrics": [
          {
            "label": "Eğitilebilir parametre",
            "value": "≈ 40 M (%0.5)"
          }
        ],
        "flows": [
          "x",
          "16",
          "Δ"
        ]
      },
      {
        "title": "Tek başına LoRA hâlâ sıkışık",
        "text": [
          "Dondurulmuş temel model hâlâ GPU belleğinde durmak zorunda. 16-bit hassasiyette 8 milyar ağırlık 16 GB tutar ve uzun sözleşmelerin <b>activation'ları</b> birkaç GB daha ekler.",
          "Yaklaşık 22 GB'ta, kısa batch'lerle ve daha uzun dokümanlara yer kalmadan çalışır. İdare eder, ama out-of-memory çökmesine bir uzun sözleşme uzaklıkta."
        ],
        "subs": {
          "gpu": "24 GB'ın ≈ 22'si dolu"
        },
        "metrics": [
          {
            "label": "Temel ağırlıklar",
            "value": "16 GB"
          },
          {
            "label": "Toplam",
            "value": "≈ 22 GB"
          }
        ]
      },
      {
        "title": "QLoRA: temeli 4 bit'te sakla",
        "text": [
          "<b>QLoRA</b> dondurulmuş temeli 4-bit biçiminde, yaklaşık 5 GB olarak tutar ve her katmanı sadece onunla hesap yaparken 16-bit'e açar. Adapter'lar hâlâ 16-bit'te eğitilir, bu yüzden kalite düz LoRA'ya yakın kalır.",
          "Artık eğitim yaklaşık 10 GB kullanıyor ve 8k token'lık sözleşmelere yer kalıyor. Tüm fine-tune bir gecede büronun kendi GPU'sunda çalışıyor."
        ],
        "subs": {
          "W": "4-bit, donmuş (≈ 5 GB)",
          "gpu": "24 GB'ın ≈ 10'u dolu"
        },
        "metrics": [
          {
            "label": "Temel ağırlıklar",
            "value": "≈ 5 GB"
          },
          {
            "label": "Toplam",
            "value": "≈ 10 GB"
          }
        ],
        "flows": [
          "eğit"
        ]
      },
      {
        "title": "Adapter'lar küçük, değiştirilebilir dosyalardır",
        "text": [
          "Eğitimin çıktısı her katman için sadece A ve B'dir: 80 MB'lık bir dosya. Büro NDA'lar için bir, kira sözleşmeleri için bir, M&A için bir tane eğitiyor ve hepsini temel modelin tek bir kopyası üzerinde sunuyor.",
          "<b>Prefix tuning</b> daha hafif bir kuzendir: girdinin önündeki birkaç sanal token'ı eğitir. Daha da ucuzdur, ama zor görevlerde genelde LoRA'dan daha az isabetlidir."
        ],
        "takeaway": "LoRA küçük bir eklenti eğitir; QLoRA dondurulmuş temeli küçültür, böylece hepsi tek GPU'ya sığar.",
        "flows": [
          "kira",
          "Δ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "LoRA neden tam bir fine-tune'dan çok daha az GPU belleğine ihtiyaç duyar?",
        "options": [
          "Tüm ağırlıkları 4-bit'te saklar ve belleği dörde böler",
          "Temel ağırlıklar dondurulmuştur, sadece küçük adapter'ların gradient'e ve optimizer state'e ihtiyacı vardır",
          "Daha az ve daha kısa örnekle eğitir, böylece activation'lar küçük kalır",
          "Eğitim sırasında optimizer state'i CPU belleğine taşır"
        ],
        "why": "Tam fine-tune belleğinin çoğu her ağırlık için gradient ve optimizer state'tir. LoRA bunları sadece küçük A ve B matrisleri için tutar."
      },
      {
        "q": "QLoRA'daki Q neyi değiştirir?",
        "options": [
          "Adapter'lar 4-bit'te eğitilir",
          "Dondurulmuş temel model 4-bit'te saklanır, adapter'lar daha yüksek hassasiyette eğitilir",
          "Optimizer belleğinden tasarruf için gradient'ler 4-bit'te saklanır",
          "Adapter'ların rank'ı dörtte birine iner"
        ],
        "why": "Dondurulmuş temeli quantize etmek belleğin çoğunu kurtarır; eğitilebilir adapter'lar kaliteyi korumak için daha yüksek hassasiyette kalır."
      }
    ]
  },
  "distill-and-align": {
    "title": "Distillation, RLHF ve DPO tek resimde",
    "summary": "Küçük bir modele büyük bir modeli kopyalat, sonra onu insanların gerçekten tercih ettiği şeye doğru ayarla.",
    "nodes": {
      "prompts": {
        "label": "Gerçek müşteri e-postaları",
        "sub": "geçen çeyrekten 50,000"
      },
      "teacher": {
        "label": "Teacher model",
        "sub": "büyük, cevap başına ~$0.02"
      },
      "set": {
        "label": "Teacher cevapları",
        "sub": "50,000 örnek cevap"
      },
      "student": {
        "label": "Student model",
        "sub": "8B, cevap başına ~$0.001"
      },
      "agents": {
        "label": "Destek temsilcileri",
        "sub": "daha iyi cevabı seçer"
      },
      "pairs": {
        "label": "Tercih çiftleri",
        "sub": "5,000 seçilen vs reddedilen"
      },
      "rm": {
        "label": "Reward model",
        "sub": "her cevabı puanlar"
      }
    },
    "edges": {
      "p-t": "sor",
      "t-s": "kaydet",
      "s-st": "taklit et",
      "a-p": "etiketle",
      "p-rm": "eğit",
      "rm-st": "reward (RL)",
      "p-st": "DPO: doğrudan"
    },
    "groups": {
      "g-dist": "Distillation · teacher'ı kopyala",
      "g-pref": "Preference tuning · insanların tercihini öğren"
    },
    "steps": [
      {
        "title": "Büyük model çalışıyor ama çok pahalı",
        "text": [
          "Bir online perakendeci müşteri e-postalarına cevapları büyük bir frontier modelle taslak olarak yazıyor. Kalite harika. Ama ayda 2 milyon e-postayla fatura yaklaşık $40,000 ve her cevap 2.5 saniye sürüyor.",
          "Görev dar: siparişler, iadeler, teslimat. Küçük bir model bunu yapabilir, eğer büyükten öğrenirse."
        ],
        "metrics": [
          {
            "label": "Aylık maliyet",
            "value": "$40,000"
          },
          {
            "label": "Latency",
            "value": "2.5 sn"
          }
        ],
        "flows": [
          "e-posta"
        ]
      },
      {
        "title": "Teacher ders kitabını yazar",
        "text": [
          "50,000 gerçek e-postayı büyük <b>teacher</b>'dan geçir ve her cevabı kaydet. API token olasılıklarını veriyorsa onları da tut: teacher'ın her alternatiften ne kadar emin olduğunu gösterirler ve tek başına son metinden daha çok şey öğretirler."
        ],
        "metrics": [
          {
            "label": "Tek seferlik etiketleme",
            "value": "≈ $1,000"
          }
        ],
        "flows": [
          "e-posta",
          "cevap"
        ]
      },
      {
        "title": "Student taklit etmeyi öğrenir",
        "text": [
          "8B'lik açık bir modeli (<b>student</b>) önceki dersteki LoRA ile bu cevaplar üzerinde fine-tune et. Bu knowledge distillation'dır: student teacher'ın genel bilgisini değil, <em>bu</em> görevdeki davranışını kopyalar.",
          "Ayrılmış 500 e-postada student, maliyetin yirmide birine teacher'ın kalitesinin %94'ünü yakalıyor."
        ],
        "metrics": [
          {
            "label": "Teacher'a göre kalite",
            "value": "%94"
          },
          {
            "label": "Aylık maliyet",
            "value": "≈ $2,000"
          }
        ],
        "flows": [
          "öğren"
        ]
      },
      {
        "title": "Taklit, tercih edilenle aynı şey değil",
        "text": [
          "Taslakları gönderen temsilciler hâlâ onları düzenliyor: çok fazla özür, çok uzun, iadeyi çok erken teklif ediyor. Teacher'da da bu alışkanlıklar vardı, student da onları kopyaladı.",
          "<b>Tercihleri topla</b>: temsilcilere aynı e-posta için iki taslak göster ve hangisinin daha iyi olduğunu sor. Bu tür 5,000 <em>seçilen vs reddedilen</em> çifti onların zevkini yakalar."
        ],
        "metrics": [
          {
            "label": "Düzenlenen taslak",
            "value": "%41"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RLHF: judge olarak bir reward model",
        "text": [
          "Klasik <b>RLHF</b> çiftler üzerinde ayrı bir reward model eğitir, böylece her cevabı puanlayabilir. Sonra reinforcement learning, student'ı reward model'in yüksek puanladığı cevaplar üretmeye doğru iter.",
          "İşe yarar ve bugünün chat modellerini şekillendirdi, ama ağırdır: bellekte aynı anda birkaç model ve eğitim reward'ı istismar etmeye kayabilir."
        ],
        "flows": [
          "çiftler",
          "puan"
        ]
      },
      {
        "title": "DPO: doğrudan çiftlerden öğren",
        "text": [
          "<b>DPO</b> (Direct Preference Optimization) reward model'i atlar. Student'ı, çok uzaklaşmasın diye kendisinin dondurulmuş bir kopyasıyla karşılaştırarak, seçilen cevapları daha olası ve reddedilenleri daha az olası yapacak şekilde doğrudan eğitir.",
          "Sıradan tek bir eğitim döngüsü, tek GPU, RL yok. Bir müşteri projesi için genelde pratik seçim budur."
        ],
        "flows": [
          "seçilen ↑ reddedilen ↓"
        ]
      },
      {
        "title": "Maliyet için kopyala, zevk için hizala",
        "text": [
          "DPO'dan sonra temsilciler taslakların %41'i yerine %12'sini düzenliyor ve sistem eskisinin yirmide birine mal oluyor. Teacher'ı elde tut: yeni veri etiketlemek ve eval judge'ı olarak faydalıdır."
        ],
        "takeaway": "Distillation büyük bir modelin yapabildiğini kopyalar; RLHF ve DPO onu insanların tercih ettiğine doğru yönlendirir.",
        "metrics": [
          {
            "label": "Düzenlenen taslak",
            "value": "%41 → %12"
          },
          {
            "label": "Aylık maliyet",
            "value": "$40k → $2k"
          },
          {
            "label": "Latency",
            "value": "0.6 sn"
          }
        ],
        "flows": [
          "beceri",
          "zevk"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DPO'nun klasik RLHF'ye göre ana pratik avantajı ne?",
        "options": [
          "İnsan tercih verisine ihtiyaç duymaz",
          "Ayrı reward model'i ve RL döngüsünü atlar, doğrudan seçilen vs reddedilen çiftleri üzerinde eğitir",
          "Daha az tercih çiftiyle daha iyi bir reward model eğitir",
          "Modelin eğitim sırasında çevrimiçi yeni cevaplar keşfetmesine izin verir"
        ],
        "why": "DPO yine tercih çiftlerini kullanır ama onları basit bir eğitim hedefine çevirir; yönetilecek bir reward model ya da reinforcement learning yoktur."
      },
      {
        "q": "Distill edilmiş student, teacher'ın aşırı özür dileme alışkanlığını kopyaladı. Neden?",
        "options": [
          "Student öğrenmek için çok küçük",
          "Distillation teacher'ın çıktılarını kusurları dahil taklit eder",
          "LoRA adapter'ları temel modelin üslubunu unutturmak için fazla küçük",
          "50,000 e-postanın çoğu özür gerektiren şikâyetlerdi"
        ],
        "why": "Student teacher'ın cevaplarından öğrenir. Teacher'ın alışkanlıklarının ötesine geçmek için insan tercihleri gibi farklı bir sinyale ihtiyacın var."
      }
    ]
  }
});
