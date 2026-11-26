
# TASKFLOW - Görev Yönetim API'si

## Projenin Amacı

TASKFLOW, kurum içerisindeki görevlerin oluşturulmasını,
listelenmesini, güncellenmesini ve silinmesini sağlayan
REST API tabanlı bir görev yönetim sistemidir.

## Kullanılan Teknolojiler

- JavaScript
- Node.js
- Express.js
- Postman
- Visual Studio Code

## Projenin İndirilmesi

1. GitHub üzerinden TASKFLOW proje reposunu açın.
2. Code butonuna tıklayın.
3. Download ZIP seçeneği ile projeyi indirin.
4. ZIP dosyasını çıkartın ve proje klasörünü VS Code ile açın.

## Kurulum

Bilgisayarınızda Node.js ve npm kurulu olmalıdır.

Proje klasöründe terminal açılarak gerekli bağımlılıklar yüklenir.

```bash
npm install
```

## Projenin Çalıştırılması

```bash
npm start
```

Sunucu http://localhost:3000 adresinde çalışmaktadır.

## API Endpointleri

| Metot | Endpoint | Açıklama |
|---|---|---|
| GET | /tasks | Tüm görevleri listeler |
| GET | /tasks/:id | Belirli bir görevi görüntüler |
| POST | /tasks | Yeni görev oluşturur |
| PUT | /tasks/:id | Mevcut görevi günceller |
| DELETE | /tasks/:id | Görevi siler |

## Veri Modeli

- id: Görevin benzersiz kimliği
- title: Görev başlığı
- description: Görev açıklaması
- assignee: Görevin atandığı kişi
- priority: Görev önceliği
- status: Görev durumu
- createdAt: Oluşturulma tarihi

Veriler JavaScript dizisi içerisinde bellekte tutulmaktadır.
Sunucu yeniden başlatıldığında veriler başlangıç durumuna döner.

## Logger Middleware

Sunucuya gelen HTTP isteklerinin metot, endpoint,
tarih ve saat bilgileri terminale kaydedilmektedir.

## API Testleri

Tüm temel CRUD işlemleri Postman kullanılarak test edilmiştir.
Ayrıca bulunamayan görevler için 404 hata testi gerçekleştirilmiştir.

Test ve Logger ekran görüntüleri screenshots klasöründe bulunmaktadır.

## Proje Dokümantasyonu

Proje tanıtım dokümanı docs klasöründe bulunmaktadır.
