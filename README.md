# LaNivoraBackend

🌍 **Dil / Language:** [Türkçe](#-proje-amacı) | [English](#-project-purpose)

---

## 🎯 Proje Amacı
LaNivoraBackend, modern web uygulamaları için geliştirilmiş yüksek performanslı, ölçeklenebilir ve güvenli bir RESTful API sunucusudur. Proje; kategori yönetimi, ürün/içerik operasyonları, kullanıcı kimlik doğrulama süreçleri ve bulut tabanlı medya yönetimini merkezi ve sürdürülebilir bir mimari altında çözmeyi amaçlamaktadır.

Katmanlı mimari (Layered Architecture) ve Repository deseni benimsenerek inşa edilen bu arka uç sistemi; veri tabanı işlemlerini iş mantığından (business logic) izole eder. Bu sayede kod tabanının bakımını kolaylaştırırken, TypeScript desteği ile tip güvenliğini en üst düzeye çıkararak hata payını minimize eder.

## 🛠️ Kullanılan Teknolojiler
* **Çalışma Ortamı ve Dil:** Node.js (v20.x), TypeScript
* **Web Çerçevesi:** Express.js (v5)
* **Veritabanı ve Modelleme:** MongoDB, Mongoose ODM
* **Kimlik Doğrulama ve Güvenlik:** JSON Web Tokens (JWT), Bcrypt, CORS
* **Medya Yönetimi ve Depolama:** Multer, Cloudinary, Multer-Storage-Cloudinary
* **Geliştirme ve Yapılandırma:** Dotenv, ts-node, Nodemon

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda ayağa kaldırmak için aşağıdaki adımları sırasıyla takip edebilirsiniz:

1. **Depoyu Klonlayın:**
```bash
git clone https://github.com/Merenylmz/LaNivoraBackend.git
cd LaNivoraBackend
```

2. **Bağımlılıkları Yükleyin:**
```bash
npm install
```

3. **Ortam Değişkenlerini Tanımlayın:**
`.env.example` dosyasını referans alarak kök dizinde bir `.env` dosyası oluşturun ve gerekli değişkenleri doldurun:
```bash
cp .env.example .env
```
*(Örnek değişkenler: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`)*

4. **Projeyi Çalıştırın:**
* Geliştirme (Development) Modu:
```bash
npm run start:dev
```
* Canlı/Derlenmiş (Production) Mod:
```bash
npm run build
npm start
```

## 📌 Ek Bilgiler ve Özellikler
* **Repository Deseni:** Veri erişim katmanı (Repository), servis ve denetleyici (Controller) katmanlarından ayrılarak yeniden kullanılabilir ve test edilebilir bir yapı sunar.
* **Bulut Tabanlı Medya Entegrasyonu:** Multer ve Cloudinary entegrasyonu sayesinde yüklenen görseller doğrudan bulutta barındırılır ve optimize edilir.
* **JWT & Rol Bazlı Güvenlik:** İstemci istekleri özel Middleware katmanları ile doğrulanır, şifreler Bcrypt algoritmasıyla güvenli bir biçimde hash'lenir.
* **Tip Güvenliği:** TypeScript arayüzleri (`Interfaces`) kullanılarak veri modelleri, istek gövdeleri ve işlev parametreleri sıkı bir biçimde denetlenir.

---

# LaNivoraBackend (English)

## 🎯 Project Purpose
LaNivoraBackend is a high-performance, scalable, and secure RESTful API server designed for modern web applications. The project provides robust back-end capabilities including category and content management, user authentication workflows, and cloud-based media processing under a unified and maintainable structure.

Built with a Layered Architecture and the Repository Pattern, the system decouples database operations from core business logic. This modular design simplifies codebase maintenance while TypeScript maximizes type safety and minimizes runtime exceptions.

## 🛠️ Technologies Used
* **Runtime & Language:** Node.js (v20.x), TypeScript
* **Web Framework:** Express.js (v5)
* **Database & ODM:** MongoDB, Mongoose
* **Authentication & Security:** JSON Web Tokens (JWT), Bcrypt, CORS
* **Media Handling & Storage:** Multer, Cloudinary, Multer-Storage-Cloudinary
* **Development & Tooling:** Dotenv, ts-node, Nodemon

## 🚀 Installation and Usage

Follow the steps below to set up and run the project locally:

1. **Clone the Repository:**
```bash
git clone https://github.com/Merenylmz/LaNivoraBackend.git
cd LaNivoraBackend
```

2. **Install Dependencies:**
```bash
npm install
```

3. **Configure Environment Variables:**
Create a `.env` file in the root directory based on the `.env.example` file and set the required variables:
```bash
cp .env.example .env
```
*(Variables typically include: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`)*

4. **Run the Application:**
* Development Mode:
```bash
npm run start:dev
```
* Production Mode:
```bash
npm run build
npm start
```

## 📌 Additional Information & Features
* **Repository Pattern:** The data access layer is decoupled from controllers, promoting maintainability, clean separation of concerns, and testability.
* **Cloud Asset Management:** Integrated with Multer and Cloudinary for seamless cloud image uploads and optimized content delivery.
* **JWT & Route Guarding:** Custom middleware handles token validation and route authorization, with password security enforced via Bcrypt hashing.
* **Strict Type Safety:** Strongly typed contracts defined across TypeScript `Interfaces`, ensuring consistent data structures across the application lifecycle.