# 🧠 Learnify - AI Study Assistant (Gemini AI Chatbot)

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Node.js](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white)

Learnify adalah platform aplikasi edukasi modern yang dilengkapi dengan **AI Study Assistant** (Chatbot) cerdas. Aplikasi ini dibangun untuk membantu proses pembelajaran dengan memberikan panduan, tips, dan menjawab berbagai pertanyaan dari pengguna secara instan layaknya tutor pribadi.

---

## ✨ Fitur Utama
- **Modern UI/UX**: Desain antarmuka bergaya *Glassmorphism* dengan tema gelap (Dark Mode) yang memanjakan mata.
- **Smart Floating Chatbot**: Chatbot AI yang terintegrasi secara mulus melalui *floating bubble widget*, persis seperti aplikasi asisten modern.
- **Fast Response**: Menggunakan model kecerdasan buatan dari Google Gemini yang sangat responsif.
- **Responsive Design**: Tampilan yang responsif dan tersusun rapi menggunakan Flexbox dan CSS Grid.

---

## 🤖 Model AI yang Digunakan
Aplikasi ini ditenagai secara penuh oleh **Google Gemini API** (menggunakan SDK resmi `@google/genai`).
Model spesifik yang digunakan adalah:
* **`gemini-3.5-flash-lite`** / **`gemini-flash-latest`**: Model unggulan Google yang dirancang khusus untuk kecepatan (*low latency*) dan efisiensi tinggi, sangat ideal untuk membalas obrolan chatbot secara *real-time*.

---

## 🏗️ Struktur Proyek
Proyek ini mengusung arsitektur *Client-Server* terpisah:

```text
📦 Project Boothcamp AI
 ┣ 📂 Client        # Frontend (Aplikasi Antarmuka Pengguna)
 ┃ ┣ 📂 src         # Source code React (Komponen, CSS, Assets)
 ┃ ┗ 📜 package.json
 ┗ 📂 Server        # Backend (API dan Logika Server)
   ┣ 📜 index.js    # Konfigurasi Server Express & Integrasi Gemini
   ┣ 📜 .env        # (Dibutuhkan) File konfigurasi API Key
   ┗ 📜 package.json
```

---

## 🚀 Cara Menjalankan Proyek (Local Development)

Untuk menjalankan proyek ini di komputer Anda, pastikan Anda telah menginstal **Node.js** dan **npm**.

### 1. Persiapan Backend (Server)
Buka terminal baru dan jalankan perintah berikut:
```bash
# Masuk ke folder Server
cd Server

# Install semua dependency
npm install

# Buat file .env di dalam folder Server dan isi dengan API Key Gemini Anda:
# GEMINI_API_KEY=masukkan_api_key_anda_disini

# Jalankan server backend (Otomatis berjalan di http://localhost:3000)
npm run dev
```

### 2. Persiapan Frontend (Client)
Buka tab terminal baru (biarkan server tetap menyala) dan jalankan:
```bash
# Masuk ke folder Client
cd Client

# Install semua dependency
npm install

# Jalankan aplikasi frontend (Vite)
npm run dev
```
Setelah itu, buka browser Anda dan kunjungi URL yang diberikan oleh Vite (biasanya `http://localhost:5173`).

---
*Dibuat untuk Project Bootcamp AI - Hendi Firmansah*
