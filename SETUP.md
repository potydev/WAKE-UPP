# Setup Instructions - WAKE UPP

## 📋 Langkah-langkah Setup

### 1. Install Dependencies Backend

```bash
cd /home/potydev/WAKE-UP
npm install
```

### 2. Setup Environment Variables

```bash
# Copy file environment
cp .env.example .env

# Edit .env dan tambahkan GEMINI_API_KEY
# Buka .env dan isi:
GEMINI_API_KEY=your_gemini_api_key_dari_google_ai_studio
```

**Cara Dapat Gemini API Key:**
1. Buka https://makersuite.google.com/app/apikey
2. Buat API key baru
3. Copy ke file .env

### 3. Setup Database

Database SQLite akan otomatis dibuat saat backend pertama kali berjalan di folder `database/`.

### 4. Jalankan Backend

```bash
# Terminal 1: Jalankan server
npm start

# Atau dengan nodemon untuk auto-reload
npm run dev

# Terminal 2 (Opsional): Jalankan scheduler untuk testing
node backend/scheduler.js
```

Backend akan berjalan di `http://localhost:3000`

### 5. Setup Mobile App (React Native Expo)

```bash
# Install Expo dependencies
npx expo install

# Atau manual install
npm install --legacy-peer-deps
```

### 6. Konfigurasi API URL untuk Mobile

Edit file `src/config.js` dan sesuaikan `API_URL`:

**Untuk Android Emulator:**
```javascript
export const API_URL = 'http://10.0.2.2:3000/api';
```

**Untuk Physical Device (Android Phone di jaringan yang sama):**
```javascript
export const API_URL = 'http://YOUR_COMPUTER_IP:3000/api';
```

**Cara cari IP komputer:**
```bash
# Linux
ip addr show | grep "inet "

# Mac
ifconfig | grep "inet "

# Windows
ipconfig
# Cari IPv4 Address
```

### 7. Jalankan Mobile App

```bash
# Start Expo
npx expo start

# Atau
npm start
```

### 8. Scan QR Code dengan Expo Go

1. Install **Expo Go** dari Google Play Store
2. Buka Expo Go di Android phone
3. Scan QR code dari terminal/Expo Dev Tools
4. Aplikasi akan load di phone

## 🧪 Testing

### Test Backend

```bash
# Test health check
curl http://localhost:3000/api/health

# Test get notes
curl http://localhost:3000/api/notes
```

### Test Mobile App

1. Pastikan backend berjalan
2. Buka app di Expo Go
3. Complete onboarding
4. Buat komitmen baru
5. Test update status (DONE/SKIP)

## 📱 Struktur Project

```
WAKE-UP/
├── backend/              # Backend Node.js
│   ├── database.js       # SQLite setup
│   ├── gemini.js         # Gemini AI integration
│   ├── routes/           # API routes
│   ├── scheduler.js      # Reminder scheduler
│   └── server.js         # Express server
├── src/                  # React Native source
│   ├── screens/          # App screens
│   ├── config.js         # API configuration
│   └── utils/            # Utilities
├── database/             # SQLite database (auto-created)
├── assets/               # Images, icons, etc
├── App.js                # Main app entry
├── app.json              # Expo config
└── package.json          # Dependencies
```

## ⚠️ Troubleshooting

### Backend tidak bisa connect
- Pastikan port 3000 tidak digunakan aplikasi lain
- Check firewall settings
- Pastikan `.env` sudah di-setup dengan benar

### Mobile app tidak bisa connect ke backend
- Pastikan IP address benar di `src/config.js`
- Pastikan phone dan komputer di jaringan WiFi yang sama
- Check bahwa backend sudah berjalan
- Untuk emulator, pastikan menggunakan `10.0.2.2` bukan `localhost`

### Gemini API error
- Pastikan API key valid di `.env`
- Check quota Gemini API (free tier ada limit)
- Pastikan format API key benar (tidak ada spasi)

### Expo Go error
- Pastikan versi Expo Go terbaru
- Clear cache: `npx expo start -c`
- Restart Expo Go app

## 🚀 Production Notes

Untuk production:
1. Setup proper database (PostgreSQL)
2. Setup Expo Push Notifications service
3. Deploy backend ke cloud (Heroku, Railway, dll)
4. Build standalone app dengan EAS Build
5. Setup proper scheduler dengan cron jobs di server

## 📞 Support

Jika ada masalah, check:
- Logs di terminal backend
- Logs di Expo Dev Tools
- Network requests di React Native Debugger
