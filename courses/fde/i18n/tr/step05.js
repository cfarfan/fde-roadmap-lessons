// Türkçe: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Bir RAG cevabı nasıl oluşur",
    "summary": "Tek bir destek sorusunu indexing, retrieval ve kaynağa dayalı bir cevap boyunca takip et.",
    "nodes": {
      "docs": {
        "label": "Yardım merkezi + ticket'lar",
        "sub": "12,000 sayfa",
        "tag": "müşteri verisi"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "her biri ~400 token"
      },
      "embed1": {
        "label": "Embedding modeli",
        "sub": "metin → 1,024 sayı"
      },
      "vdb": {
        "label": "Vector database",
        "sub": "61,000 vektör",
        "tag": "vector db"
      },
      "user": {
        "label": "Destek temsilcisi",
        "sub": "\"30 günden sonra iptal edebilir miyim?\""
      },
      "app": {
        "label": "RAG servisi",
        "sub": "senin kodun"
      },
      "embed2": {
        "label": "Embedding modeli",
        "sub": "aynı model"
      },
      "llm": {
        "label": "LLM",
        "sub": "cevabı yazar"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "soru + en iyi 4 chunk"
      }
    },
    "edges": {
      "d-c": "böl",
      "c-e": "embed",
      "e-v": "sakla",
      "u-a": "soru",
      "a-e": "sorguyu embed et",
      "e2-v": "en yakın komşular",
      "v-ctx": "en iyi 4 chunk",
      "llm-a": "cevap + kaynaklar",
      "a-u": "cevap"
    },
    "groups": {
      "idx": "Indexing · önceden çalışır",
      "query": "Cevaplama · soru başına çalışır"
    },
    "steps": [
      {
        "title": "Bilgi müşteride, modelde değil",
        "text": [
          "Bir sigortacı destek ekibi için bir asistan istiyor. Cevaplar hiçbir açık modelin eğitilmediği 12,000 yardım merkezi sayfasında ve eski ticket'larda duruyor.",
          "RAG (retrieval-augmented generation) bunu hiçbir şey eğitmeden çözer: önce ilgili pasajları bul, sonra onları soruyla birlikte modele ver."
        ],
        "takeaway": "RAG = önce ara, sonra bulduğundan cevap ver."
      },
      {
        "title": "Bir kez indeksle: böl, embed et, sakla",
        "text": [
          "Önceden bir chunker her sayfayı birkaç yüz token'lık pasajlara böler. Bir embedding modeli her pasajı bir vektöre çevirir: benzer anlamların birbirine yakın düştüğü bir sayı listesi.",
          "Vektörler bir vector database'e gider. Bu bir batch job olarak ve dokümanlar her değiştiğinde yeniden çalışır."
        ],
        "metrics": [
          {
            "label": "Sayfa",
            "value": "12,000"
          },
          {
            "label": "Chunk",
            "value": "61,000"
          }
        ],
        "flows": [
          "sayfa",
          "chunk",
          "vektör"
        ]
      },
      {
        "title": "Bir soru geliyor",
        "text": [
          "Bir destek temsilcisi soruyor: \"Müşteri 30 günden sonra iptal edebilir mi?\" İstek RAG servisine gidiyor; bir FDE'nin genelde sahada yazdığı kod."
        ],
        "flows": [
          "S"
        ]
      },
      {
        "title": "Soruyu embed et ve anlama göre ara",
        "text": [
          "Servis soruyu dokümanlar için kullanılan <b>aynı</b> embedding modeliyle embed eder; böylece ikisi aynı vektör uzayında yaşar.",
          "Vector database, vektörleri sorunun vektörüne en yakın duran chunk'ları döndürür. Bu, ifadeler farklı olsa bile çalışır (\"iptal\" vs \"poliçeyi feshetmek\")."
        ],
        "metrics": [
          {
            "label": "Arama süresi",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "S",
          "vektör"
        ]
      },
      {
        "title": "Prompt'u en iyi sonuçlardan kur",
        "text": [
          "En iyi eşleşen dört chunk, bir talimatla birlikte sorunun yanına prompt'a yapıştırılır: sadece bu pasajlardan cevap ver ve onlara atıf yap."
        ],
        "flows": [
          "4 chunk"
        ],
        "callout": "İptal politikası §4.2, SSS #118, ticket 88213, şartlar s.3"
      },
      {
        "title": "LLM pasajlardan cevap verir",
        "text": [
          "Model soruyu ve getirilen pasajları okur, kaynaklarını gösteren bir cevap yazar. Eğitim verisini hatırlamıyor; ona verdiğin şeyi okuyor."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Üretim",
            "value": "1.8 sn"
          }
        ],
        "flows": [
          "prompt",
          "cevap"
        ]
      },
      {
        "title": "Kaynaklarla cevap ver ve nerede bozulduğunu bil",
        "text": [
          "Temsilci bir cevap ve politika §4.2'ye linkler alıyor, böylece kontrol edebiliyor. Bir RAG cevabı yanlış olduğunda, sorun genelde bir model sorunu değil, <em>retrieval</em> sorunudur (doğru chunk hiç gelmedi).",
          "Bu yüzden sonraki dersler chunking, hybrid search ve reranking'i ele alıyor ve Adım 8 retrieval'ı ayrıca değerlendiriyor."
        ],
        "takeaway": "RAG'i önce retrieval tarafından debug et: doğru pasaj prompt'a ulaştı mı?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Asistan iptallerle ilgili yanlış bir cevap verdi. İlk neyi kontrol etmelisin?",
        "options": [
          "Daha büyük bir LLM'e geç",
          "Doğru politika chunk'ının getirilen en iyi sonuçlarda olup olmadığını",
          "Temperature'ı yükselt",
          "Modeli yardım merkeziyle fine-tune et"
        ],
        "why": "RAG hatalarının çoğu retrieval hatasıdır. Pasaj prompt'a hiç ulaşmadıysa, hiçbir model ondan cevap veremez."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: nasıl böldüğün neyi bulacağını belirler",
    "summary": "Yanlış kartın ücretlerini söyleyen bir banka asistanını, dokümanların kesilme şeklini değiştirerek düzelt.",
    "nodes": {
      "doc": {
        "label": "Kart şartları PDF'leri",
        "sub": "38 ürün · 900 sayfa",
        "tag": "müşteri verisi"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "her 400 token'da"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "\"...Platinum Card. 5. Fees and charges. The fees below apply to...\""
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "\"| Late payment | $39 | Returned payment | $29 |...\""
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "\"...foreign transaction fee 2.5%. 6. Rewards...\""
      },
      "q": {
        "label": "Soru",
        "sub": "\"Platinum kartta gecikme ücreti?\""
      },
      "ctxw": {
        "label": "Context yazarı",
        "sub": "LLM, chunk başına bir çağrı"
      }
    },
    "edges": {
      "d-c": "böl",
      "q-2": "ilk sonuç?",
      "ch-w": "chunk + doküman",
      "w-3": "+ 1 satır"
    },
    "steps": [
      {
        "title": "Aramadan önce biri nereden kesileceğine karar verir",
        "text": [
          "Bir bireysel bankacılık bankası, çağrı merkezi asistanının 38 kart ve kredi ürününün şartlarından (yaklaşık 900 sayfa PDF) ücret sorularını cevaplamasını istiyor.",
          "Hiçbir şey bütün halinde embed edilmez. Bir chunker önce her dokümanı parçalara keser ve her parça kendi başına aranır. Kesim, bir aramanın neyi bulabileceğine karar verir."
        ],
        "takeaway": "Chunk, retrieval'ın birimidir: kendi başına anlamlı olmalı.",
        "metrics": [
          {
            "label": "Sayfa",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Sabit boyutlu chunk'lar anlamın ortasından keser",
        "text": [
          "İlk versiyon nereye denk gelirse gelsin her 400 token'da keser. Chunk 212 ücret tablosunu tutuyor, ama \"Platinum Card\" kelimeleri chunk 211'de kalmış.",
          "Platinum gecikme ücreti sorulduğunda arama \"$39\" içeren ve ürün adı olmayan bir chunk döndürüyor. Gold kartın tablosundan daha yükseğe sıralanmıyor ve asistan 4 seferde 1 yanlışını söylüyor."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%61"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Ürün adı olmayan bir ücret tablosu"
      },
      {
        "title": "Overlap cümlelere yardım eder, yapıya değil",
        "text": [
          "Yaygın bir ilk çözüm overlap: her chunk bir öncekinin son 60 token'ını tekrarlar, böylece sınırda kesilen bir cümle bir yerde bütün olarak görünür.",
          "Bu bölünmüş cümleleri kurtarır, ama başlık tablonun 300 token yukarısında ve hâlâ erişilemez. Overlap ucuz bir sigortadır, tedavi değil."
        ],
        "subs": {
          "chunker": "400 token · 60 overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%64"
          },
          {
            "label": "Chunk",
            "value": "+%15"
          }
        ]
      },
      {
        "title": "Yapıya duyarlı chunking",
        "text": [
          "Bunun yerine dokümanın yapısını parse et: başlıklardan ve bölümlerden böl, bir tabloyu asla bölme. Her chunk başlık yolunu taşır, örneğin \"Platinum Card › 5. Fees › Late payment\".",
          "Taranmış PDF'ler önce OCR ister ki parser başlıkları ve tablo sınırlarını görebilsin. Bu genelde gerçek bir projenin en yavaş kısmıdır."
        ],
        "takeaway": "Yazarın kestiği yerden kes: bölümler, liste maddeleri, bütün tablolar.",
        "subs": {
          "chunker": "bölüme göre, tablolar bütün",
          "c1": "Platinum Card › 4. Interest › Purchase APR 24.9%...",
          "c2": "Platinum Card › 5. Fees › Late payment $39, returned payment $29",
          "c3": "Platinum Card › 5. Fees › Foreign transactions 2.5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%78"
          }
        ],
        "flows": [
          "eşleşme"
        ]
      },
      {
        "title": "Contextual retrieval: bir satır bağlam ekle",
        "text": [
          "Bazı chunk'lar yerinden çıkınca hâlâ anlam kaybediyor: \"This fee is waived in the first year\" (hangi ücret? hangi kart?). Bu yüzden embed etmeden önce bir LLM her chunk'ı tüm dokümanıyla birlikte okur ve onu konumlandıran kısa bir cümle yazar.",
          "Bu cümle chunk'la birlikte hem vektör hem keyword index'inde saklanır. Indexing sırasında chunk başına ucuz bir LLM çağrısına mal olur ve doküman üzerindeki prompt caching bu maliyeti düşük tutar."
        ],
        "subs": {
          "c3": "[Platinum Card şartları, 2026, ücretler bölümü] This fee is waived in the first year."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%89"
          },
          {
            "label": "Indexing maliyeti",
            "value": "≈ $18 tek sefer"
          }
        ],
        "flows": [
          "chunk",
          "+ bağlam"
        ]
      },
      {
        "title": "Pratik kurala göre değil, ölçerek seç",
        "text": [
          "Küçük chunk'lar hassas eşleşir ama az bağlam taşır; büyük chunk'lar bağlam taşır ama embedding'i bulanıklaştırır ve prompt'u doldurur. 300 ile 800 token arası yaygın bir başlangıçtır.",
          "FDE bunu veriyle çözer: çağrı loglarından 100 gerçek soru, her biri onu cevaplayan pasajla birlikte ve her chunking seçeneği için recall@5."
        ],
        "takeaway": "Önce küçük bir soru seti kur; sonra chunking ölçülebilir bir seçim olur.",
        "metrics": [
          {
            "label": "Sabit 400",
            "value": "%61"
          },
          {
            "label": "Bölüme göre",
            "value": "%78"
          },
          {
            "label": "+ bağlam satırı",
            "value": "%89"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Arama, hangi ürüne ait olduğunu söylemeyen bir ücret tablosu chunk'ı döndürüp duruyor. Kök sebebi ne düzeltir?",
        "options": [
          "Overlap'i 200 token'a çıkar",
          "Daha büyük bir embedding modeli kullan",
          "Doküman yapısına göre böl ve her chunk'a başlık yolunu (ya da bir bağlam satırını) ekle",
          "En iyi 5 yerine en iyi 20 chunk'ı döndür"
        ],
        "why": "Chunk'ın kendisinde onu tanımlayan bilgi eksik. Yapıya duyarlı chunking ve contextual retrieval bu bilgiyi chunk'a geri koyar."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Hybrid search ve reranking",
    "summary": "Keyword ve vektör aramasını reciprocal rank fusion ile birleştir, sonra son beşi bir reranker'a seçtir.",
    "nodes": {
      "tech": {
        "label": "Saha teknisyeni",
        "sub": "\"HX-200 pompada E-4417\""
      },
      "dense": {
        "label": "Dense search",
        "sub": "anlam · vector db",
        "tag": "vektör"
      },
      "bm25": {
        "label": "BM25 search",
        "sub": "tam kelime · inverted index",
        "tag": "keyword"
      },
      "rrf": {
        "label": "Fusion (RRF)",
        "sub": "iki sıralı listeyi birleştir"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "En iyi 5 → LLM",
        "sub": "SB-2291 #1"
      }
    },
    "edges": {
      "t-d": "sorgu",
      "t-b": "sorgu",
      "b-r": "en iyi 50",
      "d-r": "en iyi 50",
      "r-rr": "50 birleşik",
      "rr-t": "en iyi 5"
    },
    "steps": [
      {
        "title": "Kodlarla dolu bir sorgu",
        "text": [
          "Endüstriyel pompa üreten bir şirket 600 saha teknisyenine 8,000 kılavuz ve servis bülteni üzerinde bir arama asistanı veriyor. Teknisyenler \"HX-200 pompada E-4417, 10 dk sonra basınç düşüyor\" gibi şeyler yazıyor.",
          "Cevap, E-4417'den tam bir kez bahseden SB-2291 servis bülteni."
        ],
        "metrics": [
          {
            "label": "Arama / hafta",
            "value": "4,000"
          },
          {
            "label": "Doküman",
            "value": "8,000"
          }
        ]
      },
      {
        "title": "Dense search konuyu bulur, kodu kaçırır",
        "text": [
          "Vektör araması anlamları karşılaştırır. Pompalarda hidrolik basınç kaybıyla ilgili on dokümanı memnuniyetle döndürür, ama bir embedding için \"E-4417\" sadece birkaç tuhaf token'dır; bu yüzden SB-2291 38. sıraya düşer.",
          "Dense search farklı ifadelerde harikadır (\"basınç oluşmuyor\" ≈ \"basınç düşüyor\") ve tam tanımlayıcılarda zayıftır: hata kodları, parça numaraları, isimler."
        ],
        "subs": {
          "dense": "SB-2291 38. sırada"
        },
        "flows": [
          "S"
        ],
        "callout": "#1 \"Santrifüj pompalarda basınç kaybı\" (genel)"
      },
      {
        "title": "BM25 tam kelimeleri bulur",
        "text": [
          "BM25, inverted index üzerinde klasik keyword aramasıdır: her kelimeden onu içeren dokümanlara bir harita. Dokümanları sorgu kelimelerinin ne sıklıkla geçtiğine göre puanlar ve nadir kelimelere daha çok ağırlık verir.",
          "\"E-4417\" 8,000 dokümanın sadece 3'ünde geçiyor, bu yüzden çok değerli ve SB-2291 1. sırada geliyor. Ama BM25, sorguyla hiç kelime paylaşmayan farklı ifadeleri kaçırır."
        ],
        "takeaway": "Sparse (keyword) ve dense (anlam) arama farklı sorgularda başarısız olur.",
        "subs": {
          "bm25": "SB-2291 1. sırada"
        },
        "metrics": [
          {
            "label": "\"E-4417\" geçen",
            "value": "8,000'de 3"
          }
        ],
        "flows": [
          "S"
        ]
      },
      {
        "title": "İkisini de çalıştır ve RRF ile birleştir",
        "text": [
          "Hybrid search ikisini de çalıştırır ve listeleri birleştirir. Skorlar karşılaştırılamaz (BM25 14.2 diyebilir, cosine 0.81 der), bu yüzden <b>reciprocal rank fusion</b> skorları yok sayar ve sadece sıraları kullanır: her doküman her listeden <code>1/(60 + rank)</code> alır, bunlar toplanır.",
          "İki listede de iyi sıralanan bir doküman en üste çıkar; tek bir listede #1 olan da üste yakın kalır."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%64 → %81"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.026"
      },
      {
        "title": "Reranker sorguyu ve dokümanı birlikte okur",
        "text": [
          "İlk aşama aramalar hızlıdır çünkü önceden hesaplanmış vektörleri ya da kelime listelerini karşılaştırırlar. Bir <b>reranker</b> (cross-encoder) daha yavaş ama daha keskindir: sorguyu ve her adayı birlikte okur ve o pasajın o sorguyu ne kadar iyi cevapladığını puanlar.",
          "8,000 doküman için çok yavaş, 50 için gayet iyi: burada yaklaşık 120 ms. SB-2291 #3'ten #1'e çıkar."
        ],
        "metrics": [
          {
            "label": "Rerank süresi",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Prompt'a sadece en iyi beşi ulaşır",
        "text": [
          "LLM, bülten başta olmak üzere beş pasaj alır. Kısa prompt'lar daha ucuzdur ve modelin yanlış pasajı yakalamasına daha az alan bırakır.",
          "Hatırlanacak kalıp: önce ucuz ve geniş (hybrid search ile 50 getir), sonra pahalı ve hassas (5'e rerank et)."
        ],
        "takeaway": "Hybrid search ile geniş getir, sonra dar rerank et.",
        "metrics": [
          {
            "label": "Sadece dense",
            "value": "%64"
          },
          {
            "label": "Hybrid",
            "value": "%81"
          },
          {
            "label": "Hybrid + rerank",
            "value": "%90"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Reciprocal rank fusion neden BM25 ve vektör aramasının ham skorları yerine sıraları kullanır?",
        "options": [
          "Sıraları hesaplamak daha hızlı",
          "İki skor farklı ölçeklerde ve doğrudan toplanamaz",
          "Vector database'ler ham skor döndürmez",
          "RRF çalışmak için tam sayıya ihtiyaç duyar"
        ],
        "why": "14'lük bir BM25 skoru ile 0.8'lik bir cosine similarity farklı şeyler ifade eder. Sıralar iki listeyi aynı zemine koyar."
      },
      {
        "q": "Reranker'ı neden doğrudan 8,000 dokümanın hepsi üzerinde çalıştırmıyoruz?",
        "options": [
          "Çok yavaş olurdu: sorguyu her dokümanla birlikte okuması gerekir",
          "Reranker'lar sadece 50 girdi kabul eder",
          "Recall'u kötüleştirirdi",
          "Reranker'lar hata kodlarını okuyamaz"
        ],
        "why": "Cross-encoder'lar her sorgu–doküman çiftini sıfırdan puanlar, bu yüzden hızlı ilk aşama aramadan gelen kısa bir aday listesinde kullanılırlar."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting ve agentic RAG",
    "summary": "Tek arama yetmediğinde: soruyu yeniden yaz, böl ve kanıtı bulana kadar bir agent'ın aramasına izin ver.",
    "nodes": {
      "emp": {
        "label": "Çalışan",
        "sub": "\"Martta Berlin'e taşınıyorum. Ebeveyn iznim ve ulaşım yardımım ne olacak?\""
      },
      "plan": {
        "label": "RAG servisi",
        "sub": "tüm soruyu embed eder"
      },
      "q1": {
        "label": "Alt sorgu 1",
        "sub": "Almanya ebeveyn izni politikası"
      },
      "q2": {
        "label": "Alt sorgu 2",
        "sub": "ülke değiştirirken ebeveyn izni"
      },
      "q3": {
        "label": "Alt sorgu 3",
        "sub": "Berlin ofisi ulaşım yardımı"
      },
      "wiki": {
        "label": "İK politika wiki'si",
        "sub": "2,400 sayfa"
      },
      "ben": {
        "label": "Yan haklar tablosu",
        "sub": "SQL · ofis başına"
      }
    },
    "edges": {
      "e-p": "soru",
      "p-w": "tek arama",
      "3-b": "SQL",
      "b-3": "sadece ABD",
      "3-w2": "tekrar",
      "p-e": "cevap + 4 kaynak"
    },
    "steps": [
      {
        "title": "Tek soru, tek arama, yarım cevap",
        "text": [
          "9,000 kişilik bir şirket bir İK asistanı devreye alıyor. Bir çalışan iki soru barındıran tek bir mesaj yazıyor: Berlin'e taşındıktan sonra ebeveyn iznine ne olacak ve ulaşım yardımı hâlâ geçerli mi.",
          "Temel pipeline tüm mesajı embed edip tek bir arama yapıyor. Dört sonucun dördü de taşınma lojistiğiyle ilgili. Ebeveyn izni ve ulaşım hiç görünmüyor."
        ],
        "metrics": [
          {
            "label": "Cevaplanan alt soru",
            "value": "2'de 0"
          }
        ],
        "flows": [
          "S",
          "1 sorgu"
        ],
        "callout": "İlk 4: taşınma listesi, taşınma ödeneği, vize SSS, nakliye"
      },
      {
        "title": "Odaklı sorgulara yeniden yaz",
        "text": [
          "Bir <b>query rewriting</b> adımı ekle: bir LLM mesajı bağımsız, spesifik arama sorgularına çevirir. Bildiklerini kullanarak \"benim\" ve \"orada\" gibi ifadeleri çözer (çalışan Londra ofisinde) ve tek bir mesajı birkaç sorguya böler.",
          "Bu <b>multi-query retrieval</b>'dır: her sorguyu çalıştır, sonra sonuçları birleştir ve tekrarları ayıkla."
        ],
        "subs": {
          "plan": "LLM 3 sorguya yeniden yazar"
        },
        "metrics": [
          {
            "label": "Cevaplanan alt soru",
            "value": "2'de 1"
          }
        ]
      },
      {
        "title": "HyDE: taslak bir cevapla ara",
        "text": [
          "Sorular ve politika sayfaları farklı yazılır. <b>HyDE</b>, LLM'den önce makul bir cevap taslağı yazmasını ister, sonra bir politika sayfası gibi okunan bu taslağın embedding'iyle arar.",
          "Taslak uydurma detaylar içerebilir. Sorun değil: sadece gerçek dokümanları bulmak için kullanılır ve çalışana asla gösterilmez."
        ],
        "subs": {
          "q1": "taslak: \"Almanya'ya transfer olan çalışanlar izin haklarını korur ve...\""
        },
        "flows": [
          "taslak"
        ]
      },
      {
        "title": "Agentic RAG: aramayı model yönetsin",
        "text": [
          "Bazı cevaplar wiki'de hiç yok. Ulaşım yardımları, vektör araması değil SQL sorgusu gerektiren ofis bazlı bir yan haklar tablosunda duruyor.",
          "<b>Agentic RAG</b>'de LLM sabit bir pipeline yerine arama araçları alır: <code>search_wiki</code>, <code>query_benefits</code>. Her alt soru için hangi kaynağı kullanacağına kendisi karar verir."
        ],
        "subs": {
          "plan": "agent: planla → ara → kontrol",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Araç",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Kanıtı kontrol et, tekrar ara",
        "text": [
          "Agent gelen sonucu okuyor. Ulaşım yardımı satırı \"sadece ABD ofisleri\" diyor; bu yüzden orada durmuyor, sorguyu \"Almanya mobilite ödeneği\" olarak yeniden yazıyor ve Berlin karşılığını buluyor: aylık €49'luk toplu taşıma bileti.",
          "Her alt sorunun bir kaynağı olduğunda ya da 6 aramalık sabit bir bütçe dolduğunda, hangisi önce gelirse, durur."
        ],
        "takeaway": "Agentic RAG bir döngüdür: ara, oku, tekrar arayıp aramayacağına karar ver.",
        "subs": {
          "q3": "tekrar: \"Almanya mobilite ödeneği\""
        },
        "metrics": [
          {
            "label": "Kullanılan arama",
            "value": "6'da 4"
          }
        ],
        "flows": [
          "bu değil",
          "tekrar"
        ]
      },
      {
        "title": "Daha iyi cevaplar, bir bedelle",
        "text": [
          "Çalışan iki cevabı da dört kaynakla alıyor. Bedeli: 1 yerine 5 LLM çağrısı ve 2 yerine yaklaşık 7 saniye.",
          "Pratikte FDE yönlendirir: basit, tek konulu sorular düz pipeline'dan geçer, sadece karmaşık olanlar agent'a gider."
        ],
        "takeaway": "Soru zorluğuna göre yönlendir: basit sorular için düz RAG, zor olanlar için agentic RAG.",
        "metrics": [
          {
            "label": "Cevaplanan alt soru",
            "value": "2'de 2"
          },
          {
            "label": "Latency",
            "value": "2 sn → 7 sn"
          },
          {
            "label": "LLM çağrısı",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir kullanıcı mesajı birbiriyle ilgisiz iki soru içeriyor ve retrieval sadece birine ait dokümanları buluyor. En çok ne yardımcı olur?",
        "options": [
          "Top-k'yı 4'ten 40'a çıkar",
          "Mesajı ayrı odaklı sorgulara yeniden yaz ve her biri için getir",
          "Daha uzun bir context window kullan",
          "Benzerlik eşiğini düşür"
        ],
        "why": "İki konulu bir mesajın tek embedding'i iki konunun arasına düşer. Ayrı sorguların her biri kendi konusuna düşer."
      },
      {
        "q": "Sabit bir pipeline'a göre agentic RAG'in ana maliyeti ne?",
        "options": [
          "Kaynak gösteremez",
          "Daha fazla LLM çağrısı, yani soru başına daha yüksek latency ve maliyet",
          "Sadece SQL verisiyle çalışır",
          "Fine-tuning gerektirir"
        ],
        "why": "Her plan, arama kararı ve kontrol bir model çağrısı daha demek; basit soruların daha ucuz yoldan gitmesinin sebebi bu."
      }
    ]
  }
});
