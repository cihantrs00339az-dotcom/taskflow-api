# TASKFLOW — Proje Tanıtım Dokümanı

**Proje Adı:** TASKFLOW (Görev ve Proje Yönetim Sistemi API)  
**Teknoloji Yığını:** Node.js, Express.js, REST API, JSON Dosya Yönetimi  

---

## 1. Projenin Amacı
Bu proje, yazılım geliştirme ekiplerinin günlük iş akışlarını, proje görevlerini ve ekip üyelerinin sorumluluklarını merkezi bir yapı üzerinden takip edebilmesi amacıyla geliştirilmiş bir RESTful API servisidir. Eğitim sürecinde öğrenilen Node.js çalışma ortamı, Express.js ile sunucu geliştirme, modüler routing, middleware kullanımı ve CRUD operasyonları gerçek bir iş senaryosu üzerinde uygulanmıştır.

## 2. Proje Senaryosu
Bir yazılım şirketi, ekip içerisindeki görevlerin oluşturulmasını, ilgili çalışanlara atanmasını, görev durumlarının (`pending`, `in-progress`, `completed`) ve öncelik seviyelerinin (`low`, `medium`, `high`) takip edilmesini istemektedir. TASKFLOW API, bu ihtiyaçları karşılamak üzere istemci uygulamaların (web paneli, mobil uygulama veya Postman gibi API istemcileri) JSON formatında veri alışverişi yapabileceği standart uç noktalar (endpoints) sunar.

## 3. Sistem Özeti ve Mimari Yapı
Sistem, sorumlulukların ayrılması (Separation of Concerns) prensibine uygun olarak katmanlı ve modüler bir klasör yapısıyla tasarlanmıştır:

- **Sunucu ve Uygulama Katmanı (`server.js`, `src/app.js`):** Express uygulamasını ayağa kaldırır, JSON gövde ayrıştırma (`express.json()`) ve loglama katmanlarını devreye alır.
- **Routing Katmanı (`src/routes/taskRoutes.js`):** `/tasks` öneki altındaki tüm HTTP isteklerini ilgili kontrolcü fonksiyonlarına yönlendirir.
- **Kontrolcü Katmanı (`src/controllers/taskController.js`):** Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme (CRUD) iş mantığını yürütür ve uygun HTTP durum kodlarıyla (`200`, `201`, `400`, `404`, `500`) yanıt döner.
- **Temel Middleware — Logger (`src/middleware/logger.js`):** Sisteme gelen her isteğin HTTP metodunu, hedef endpoint'ini ve ISO formatındaki zaman damgasını hem konsola hem de `logs/requests.log` dosyasına kayıt altına alır.
- **Veri Yönetimi Katmanı (`src/utils/fileHelper.js`, `src/data/tasks.json`):** Harici bir veritabanı kurulumuna ihtiyaç duymadan verilerin kalıcı olarak JSON formatında saklanmasını ve okunmasını sağlar.

## 4. Veri Modeli (`Task`)
Sistemdeki her görev kaydı aşağıdaki alanlardan oluşur:

| Alan | Tip | Açıklama |
| --- | --- | --- |
| `id` | Number | Benzersiz görev kimlik numarası |
| `title` | String | Görev başlığı (zorunlu) |
| `description` | String | Görevin detaylı açıklaması |
| `status` | String | Görev durumu (`pending`, `in-progress`, `completed`) |
| `priority` | String | Öncelik seviyesi (`low`, `medium`, `high`) |
| `assignee` | String | Görevin atandığı ekip üyesi |
| `createdAt` | String | Oluşturulma zaman damgası (ISO 8601) |
| `updatedAt` | String | Son güncellenme zaman damgası (ISO 8601) |

## 5. Sunulan REST API Uçları

- `GET /tasks` — Tüm görevleri listeler.
- `GET /tasks/:id` — Belirtilen ID'ye sahip görevin detayını getirir.
- `POST /tasks` — Yeni bir görev oluşturur.
- `PUT /tasks/:id` — Mevcut bir görevin bilgilerini günceller.
- `DELETE /tasks/:id` — Belirtilen görevi sistemden kaldırır.
