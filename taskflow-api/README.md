# TASKFLOW — Görev ve Proje yönetim Sistemi API

Node.js ve Express.js kullanılarak geliştirilmiş, REST API mimarisine uygun görev ve proje yönetim sistemi arka uç (backend) uygulamasıdır.

## Özellikler

* **Tam CRUD Desteği:** Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme işlemleri.
* **Modüler Routing:** Express Router ile ayrıştırılmış temiz rota yapısı.
* **Logger Middleware:** Tüm API isteklerini HTTP metodu, endpoint ve zaman damgasıyla konsola ve `logs/requests.log` dosyasına kaydeder.
* **JSON Veri Yönetimi:** Kalıcı veri saklama için `src/data/tasks.json` dosyası üzerinden okuma/yazma.

## Gereklilikler

* [Node.js](https://nodejs.org/) (v18 veya üzeri önerilir)
* npm (Node.js ile birlikte gelir)
* Test için [Postman](https://www.postman.com/)

## Kurulum ve çalıştırma

1. **Projeyi indirin veya kopyalayın:**

```bash
   git clone <repo-adresiniz>
   cd taskflow-api
   ```

2. **Bağımlılıkları yükleyin:**

```bash
   npm install
   ```

3. **Sunucumuzu başlatın:**

```bash
   npm start
   ```

   Geliştirme modunda (otomatik yeniden başlatma ile) çalıştırmak için:

```bash
   npm run dev
   ```

Sunucu varsayılan olarak "http://localhost:3000" adresinde çalışıyor.

## Klasör Yapısı

```text
taskflow-api/
├── docs/
│   └── Proje\_Tanitim\_Dokumani.md
├── postman/
│   └── TaskFlow\_Postman\_Collection.json
├── screenshots/                 # Postman test ekran görüntüleri buraya eklenir
├── src/
│   ├── controllers/
│   │   └── taskController.js     # CRUD iş mantığı
│   ├── data/
│   │   └── tasks.json          # Örnek ve kalıcı görev verileri
│   ├── middleware/
│   │   └── logger.js            # İstek loglama middleware'i
│   ├── routes/
│   │   └── taskRoutes.js        # /tasks endpoint tanımları
│   ├── utils/
│   │   └── fileHelper.js        # JSON dosya okuma/yazma yardımcısı
│   └── app.js                  # Express uygulama yapılandırması
├── .gitignore
├── package.json
├── README.md
└── server.js                  # Sunucu giriş noktası
```

## API Endpointleri

|İşlem|Metod|Endpoint|Açıklama|
|-|-|-|-|
|Sistem Bilgisi|`GET`|`/`|Sunucu durumunu ve uç listesini döner|
|Görev Listeleme|`GET`|`/tasks`|Tüm görevleri listeler|
|Görev Detayı|`GET`|`/tasks/:id`|Belirtilen ID'ye sahip görevi getirir|
|Görev Ekleme|`POST`|`/tasks`|Yeni bir görev oluşturur|
|Görev Güncelleme|`PUT` / `PATCH`|`/tasks/:id`|Mevcut görevin bilgilerini günceller|
|Görev Silme|`DELETE`|`/tasks/:id`|Belirtilen görevi sistemden siler|

### Örnek istek Gövdesi (`POST /tasks` ve `PUT /tasks/:id`)

```json
{
  "title": "Veritabanı Şeması Tasarımı",
  "description": "Kullanıcı ve görev tablolarının hazırlanması.",
  "status": "in-progress",
  "priority": "high",
  "assignee": "Elif Aydın"
}
```

## postman ile Test

`postman/TaskFlow\_Postman\_Collection.json` dosyasını Postman'a **Import** ederek hazır CRUD isteklerini tek tıkla çalıştırabilir, ardından aldığınız ekran görüntülerini `screenshots/` klasörüne ekleyebilirsiniz.

