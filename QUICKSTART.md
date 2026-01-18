# Quick Start Guide - WAKE UPP

## 🚀 Quick Setup (5 menit)

### Step 1: Setup Backend

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env dan tambahkan GEMINI_API_KEY

# Jalankan backend
npm start
```

Backend akan berjalan di `http://localhost:3000`

### Step 2: Setup Mobile App

```bash
# Install Expo dependencies
npx expo install

# Edit src/config.js, sesuaikan API_URL:
# - Android Emulator: http://10.0.2.2:3000/api
# - Physical Device: http://YOUR_IP:3000/api

# Jalankan Expo
npx expo start
```

### Step 3: Scan QR Code

1. Install **Expo Go** dari Play Store
2. Buka Expo Go di Android phone
3. Scan QR code dari terminal
4. App akan load!

## ✅ Checklist

- [ ] Node.js terinstall (v16+)
- [ ] Backend dependencies installed (`npm install`)
- [ ] `.env` file created dengan `GEMINI_API_KEY`
- [ ] Backend running di `http://localhost:3000`
- [ ] Expo dependencies installed (`npx expo install`)
- [ ] `src/config.js` API_URL sudah disesuaikan
- [ ] Expo Go installed di Android phone
- [ ] Phone dan komputer di jaringan WiFi yang sama

## 🧪 Test Aplikasi

1. Buka app di Expo Go
2. Complete onboarding
3. Tap tombol **+** untuk buat komitmen baru
4. Isi form dan buat komitmen
5. Tap komitmen untuk lihat detail
6. Test DONE/SKIP button

## 📱 Test Backend

```bash
# Health check
curl http://localhost:3000/api/health

# Get all notes
curl http://localhost:3000/api/notes

# Create note
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test",
    "category": "belajar",
    "duration_days": 7,
    "reminder_hour": 8,
    "reminder_minute": 0,
    "mode": "brutal"
  }'
```

## ⚠️ Common Issues

**Backend tidak jalan:**
- Check port 3000 tidak digunakan
- Pastikan `.env` file ada
- Check `GEMINI_API_KEY` sudah di-set

**Mobile tidak connect:**
- Check `API_URL` di `src/config.js` benar
- Pastikan backend running
- Check WiFi sama antara phone dan komputer
- Emulator: gunakan `10.0.2.2`, bukan `localhost`

**Expo Go error:**
- Restart Expo: `npx expo start -c`
- Restart Expo Go app
- Check versi Expo Go terbaru

## 📚 Dokumentasi Lengkap

Lihat `SETUP.md` untuk detail setup.
Lihat `README.md` untuk overview aplikasi.
Lihat `GEMINI_PROMPT_EXAMPLE.md` untuk contoh prompt AI.
