# WAKE UPP - Sistem Anti-Prokrastinasi Brutal

Aplikasi mobile untuk melawan prokrastinasi dengan sistem reminder yang keras, galak, dan sarkastik tapi tetap aman.

## 🚀 Tech Stack

### Frontend
- React Native dengan Expo
- React Navigation
- Expo Notifications
- Axios untuk API calls

### Backend
- Node.js dengan Express
- SQLite database
- Node-cron untuk scheduler
- Google Gemini API untuk AI reminders

## 📋 Prerequisites

1. **Node.js** (v16 atau lebih baru)
2. **Expo CLI**: `npm install -g expo-cli`
3. **Expo Go** app di Android phone
4. **Gemini API Key** dari Google AI Studio

## 🛠️ Setup

### 1. Setup Backend

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env dan tambahkan GEMINI_API_KEY
# GEMINI_API_KEY=your_api_key_here
```

### 2. Jalankan Backend

```bash
# Terminal 1: Start server
npm start

# Terminal 2: Start scheduler (opsional, untuk testing)
node backend/scheduler.js
```

Backend akan berjalan di `http://localhost:3000`

### 3. Setup Mobile App

```bash
# Install Expo dependencies
# Copy package-app.json sebagai package.json untuk app
cp package-app.json package.json
npm install
```

Atau gunakan Expo langsung:

```bash
npx expo install
```

### 4. Konfigurasi API URL

Edit `src/config.js` dan sesuaikan `API_URL`:
- **Android Emulator**: `http://10.0.2.2:3000/api`
- **Physical Device (same network)**: `http://YOUR_COMPUTER_IP:3000/api`
- **Development**: `http://localhost:3000/api`

Cara cari IP komputer:
```bash
# Linux/Mac
ifconfig | grep "inet "

# Windows
ipconfig
```

### 5. Jalankan Mobile App

```bash
# Start Expo
npx expo start

# Atau
npm start
```

Scan QR code dengan **Expo Go** di Android phone.

## 📱 Fitur

- ✅ Onboarding screen
- ✅ Buat komitmen (note) dengan kategori dan mode reminder
- ✅ 4 mode reminder: chill, strict, brutal, savage
- ✅ Progress tracking per komitmen
- ✅ Daily status (done/skip)
- ✅ Statistik skip total
- ✅ AI-generated reminder messages via Gemini
- ✅ Push notifications (setup required)

## 🗄️ Database Schema

### Notes
- id, title, description, category
- duration_days, reminder_hour, reminder_minute
- mode (chill/strict/brutal/savage)
- total_skips, created_at, updated_at

### Daily Status
- id, note_id, day_number, status (pending/done/skip)
- date, created_at, updated_at

### Reminder History
- id, note_id, day_number, message
- sent_at

## 🔧 API Endpoints

```
GET    /api/notes              # Get all notes
GET    /api/notes/:id          # Get single note
POST   /api/notes              # Create note
PUT    /api/notes/:id          # Update note
DELETE /api/notes/:id          # Delete note
POST   /api/notes/:id/status   # Update daily status
GET    /api/notes/:id/reminders # Get reminder history
```

## 🤖 Gemini AI Integration

Sistem menggunakan Gemini API untuk generate pesan reminder yang sesuai dengan:
- Mode reminder (chill/strict/brutal/savage)
- Hari ke berapa dari total hari
- Total skip user
- Konteks skip berturut-turut

Contoh prompt:
```
Target: Belajar matematika
Hari ke 4 dari 10
User skip kemarin
Mode: brutal
```

## ⏰ Scheduler

Scheduler berjalan setiap menit (untuk demo). Di production, gunakan cron job yang sesuai:

```javascript
// Contoh cron untuk setiap jam
'0 * * * *'  // Setiap jam di menit 0
```

## 🔔 Push Notifications

Untuk push notifications di production:
1. Setup Expo push notification service
2. Simpan Expo push tokens di backend
3. Kirim notifikasi saat scheduler trigger

## 📝 Contoh Environment Variables

```env
PORT=3000
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key_here
DB_PATH=./database/wakeupp.db
API_URL=http://localhost:3000/api
```

## 🎯 Mode Reminder

- **Chill**: Santai dan ramah
- **Strict**: Tegas tapi profesional
- **Brutal**: Kasar ringan (woy, malas, niat doang)
- **Savage**: Sangat kasar dan menekan (tapi tetap aman)

## ⚠️ Catatan

- Pastikan backend berjalan sebelum menggunakan app
- Gemini API key diperlukan untuk AI reminders
- Push notifications perlu konfigurasi tambahan untuk production
- Scheduler saat ini berjalan setiap menit (untuk testing)

## 📄 License

MIT

## 👨‍💻 Development

Untuk development lebih lanjut:
- Tambahkan authentication jika perlu
- Setup proper push notification service
- Tambahkan analytics
- Optimize database queries
- Add unit tests
