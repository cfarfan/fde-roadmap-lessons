// Türkçe: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Bilinmesi Gerekenler",
      "phase": "Keşfet",
      "intro": [
        "Ayrıntılara girmeden önce, her AI Engineering sohbetinde geçen altı kelimeyi bilmemiz gerekiyor:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agent",
        "• Fine-tuning",
        "• Quantization",
        "Altısını da tek bir videoda öğren: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Bir FDE olarak bu altı kelime daha ilk müşteri toplantımızda karşımıza çıkacak. Müşteriler soracak: \"RAG mı kullanalım, fine-tuning mi?\", \"Bunu bizim için bir agent yapabilir mi?\", \"Modeli kendi sunucularımızda çalıştırabilir miyiz?\". Artık büyük resmi biliyoruz. Sonraki adımlarda her birini, her seferinde tek bir kavram olmak üzere derinlemesine öğreneceğiz; böylece bu sorulara güvenle cevap verebileceğiz."
      ]
    },
    "step-1": {
      "title": "AI ve Machine Learning Temelleri",
      "phase": "Araç kutusunu öğren",
      "intro": [
        "Bu adımda, her FDE'nin veri ekipleriyle konuşmak, müşteri verisini anlamak ve bir modelin iyi mi kötü mü olduğunu ölçmek için bilmesi gereken Machine Learning temellerini öğreneceğiz. Pratik ve odaklı tutacağız."
      ]
    },
    "step-2": {
      "title": "LLM'ler Nasıl Çalışır",
      "phase": "Araç kutusunu öğren",
      "intro": [
        "Bu adımda bir LLM'in içeriden nasıl çalıştığını, metni nasıl ürettiğini ve nerede hata yaptığını öğreneceğiz. Bir FDE, müşteriye modelin neden halüsinasyon gördüğünü, uzun bir dokümanda neyi neden unuttuğunu ve cevapların neden zaman aldığını açıklayabilmeli."
      ]
    },
    "step-3": {
      "title": "Müşteri İçin Doğru Modeli Seçmek",
      "phase": "Araç kutusunu öğren",
      "intro": [
        "Bu adımda tek bir en iyi model olmadığını öğreneceğiz. Doğru seçim müşterinin görevine, bütçesine, latency ihtiyaçlarına ve verisinin nereye gitmesine izin verildiğine bağlı. Model türlerini ve aralarında nasıl seçim yapılacağını öğreneceğiz."
      ]
    },
    "step-4": {
      "title": "Prompt Engineering ve Context Engineering",
      "phase": "Prototip",
      "intro": [
        "Bu adımda bir müşteri için sonuçları iyileştirmenin en hızlı ve en ucuz yolunu öğreneceğiz: modele daha iyi talimatlar ve daha iyi bağlam vermek. Çoğu FDE projesinde ilk büyük kazanım buradan gelir."
      ]
    },
    "step-5": {
      "title": "Müşteri Verisi Üzerinde RAG",
      "phase": "Prototip",
      "intro": [
        "Bu adımda bir LLM'in müşterinin kendi dokümanlarından, ticket'larından, wiki'lerinden ve veritabanlarından soruları nasıl cevaplayacağını öğreneceğiz. RAG, bir FDE'nin en sık inşa ettiği şeydir; bu yüzden vector search temellerinden ileri seviye retrieval'a kadar gideceğiz.",
        "Başlamadan önce RAG'e hızlı bir giriş istersen izle: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "AI Agent'lar ve Tool Entegrasyonu",
      "phase": "Prototip",
      "intro": [
        "Bu adımda bir LLM'in soru cevaplamaktan müşterinin sistemleri içinde gerçekten iş yapmaya nasıl geçtiğini öğreneceğiz: API'lerini çağırmak, araçlarını okumak ve çok adımlı görevleri tamamlamak. Tek bir agent ile başlayıp birçok agent'ın birlikte çalıştığı sistemlere geçeceğiz."
      ]
    },
    "step-7": {
      "title": "Agentic Engineering ve Coding Agent'larla Hızlı Geliştirme",
      "phase": "Prototip",
      "intro": [
        "Bu adımda güvenilir agent'lar inşa etmenin mühendislik pratiklerini, müşteri tarafında karşılaşacağımız framework'leri ve coding agent'ların nasıl çalıştığını öğreneceğiz. FDE'lerden birkaç gün içinde çalışan bir prototip çıkarmaları beklenir ve coding agent'lar bunun büyük bir parçasıdır."
      ]
    },
    "step-8": {
      "title": "Evaluation ve Observability: Müşteriye Değeri Kanıtlamak",
      "phase": "Değeri kanıtla",
      "intro": [
        "Bu adımda sistemimizin gerçekten iyi iş çıkarıp çıkarmadığını nasıl ölçeceğimizi ve production'da ne yaptığını nasıl göreceğimizi öğreneceğiz. Bir FDE için eval'ler isteğe bağlı değildir. Değeri kanıtlamanın, regresyonları yakalamanın ve müşteriden canlıya geçiş onayını almanın yolu onlardır."
      ]
    },
    "step-9": {
      "title": "AI Güvenliği, Emniyeti ve Güven",
      "phase": "Sağlamlaştır",
      "intro": [
        "Bu adımda bir AI sistemini müşterinin ortamında nasıl güvende tutacağımızı öğreneceğiz. Kurumsal müşteriler bunu çok önemser: modelin ne söylemesine izin var, ne yapmasına izin var ve saldırganlar onu nasıl kırmaya çalışabilir."
      ]
    },
    "step-10": {
      "title": "Production'da Latency ve Maliyet",
      "phase": "Sağlamlaştır",
      "intro": [
        "Bu adımda LLM'leri daha hızlı ve daha ucuz çalıştırmayı öğreneceğiz. Cevap başına 10 saniye süren ya da kullanıcı başına çok pahalıya mal olan bir demo asla production'a çıkmaz. Inference sırasında ne olduğunu, onu hızlandıran teknikleri ve müşterinin kendi sunucularında çalıştırabileceği serving engine'leri öğreneceğiz."
      ]
    },
    "step-11": {
      "title": "Fine-Tuning ve Modelleri Özelleştirmek",
      "phase": "Sağlamlaştır",
      "intro": [
        "Bu adımda prompting ve RAG yetmediğinde ne yapacağımızı öğreneceğiz: müşteri belirli bir üslup, format ya da alan davranışı istediğinde veya büyük bir modelle aynı işi yapan daha küçük ve ucuz bir model istediğinde. Bir FDE, fine-tuning'in ne zaman doğru tercih olduğunu ve ne zaman olmadığını bilmeli."
      ]
    },
    "step-12": {
      "title": "AI Sistem Tasarımı ve Altyapı",
      "phase": "Canlıya al",
      "intro": [
        "Bu adımda eksiksiz bir AI sistemini uçtan uca nasıl tasarlayacağımızı ve nerede çalıştıracağımızı öğreneceğiz. Bir FDE, müşterinin mimarlarıyla oturup tüm sistemi beyaz tahtaya çizebilmeli ve nerede çalışması gerektiği konusunda tavsiye verebilmeli: cloud'da, kendi GPU'larında ya da cihaz üzerinde.",
        "AI System Design'ı adım adım öğren: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Müşteri Senaryosu: Gerçek Zamanlı Sesli AI Agent",
      "phase": "Gerçek bir senaryo çıkar",
      "intro": [
        "Bu adımda her şeyin en çok talep edilen müşteri kurulumlarından birinde bir araya geldiğini göreceğiz: müşteri desteği, satış ya da randevu planlama için gerçek zamanlı sesli bir AI agent. Modellere, agent'lara, araçlara, latency'ye, streaming'e ve sistem tasarımına aynı anda dokunur; bu da onu uçtan uca mükemmel bir FDE projesi yapar."
      ]
    },
    "step-14": {
      "title": "Forward Deployed Engineer Mülakatlarına Hazırlan",
      "phase": "İşi al",
      "intro": [
        "AI temellerinden bir müşteri sahasında production sistemi çıkarmaya kadar her şeyi öğrendiğimize göre, artık mülakatlara hazırlanma zamanı.",
        "FDE mülakatları genellikle üç şeyi test eder:",
        "• AI Agent'larla kodlama: AI coding agent'ları kullanarak bir özelliği uçtan uca inşa etmek, debug etmek ve çıkarmak üzerine pratik, gerçek dünya geliştirmesi. Adım 7 iş akışını anlatır; bu adımdaki iki ders diğer iki turu çalıştırır, bu yüzden bunu gerçek bir repo üzerinde çalış.",
        "• AI sistem tasarımı: verilen bir müşteri problemi için kalite, latency, maliyet ve güvenlik trade-off'larıyla bir RAG sistemi, bir agent ya da sesli bir agent tasarlamak. Adım 5 ile 13 arası ve [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) rehberi bizi buna hazırlar.",
        "• Müşteri senaryoları: belirsiz bir iş problemi verilir; doğru soruları sormamız, başarıyı tanımlamamız, bir yaklaşım seçmemiz ve bunu basitçe açıklamamız gerekir. Adım 0 ve Adım 8 bizi buna hazırlar.",
        "Bunların hepsini öğrenmek için Outcome School'daki [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) programına katıl."
      ]
    }
  }
});
