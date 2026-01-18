const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.warn('GEMINI_API_KEY not found. Reminder messages will use fallback.');
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// Mode configurations
const MODE_PROMPTS = {
  chill: 'Gunakan nada santai dan ramah. Motivasi dengan lembut.',
  strict: 'Gunakan nada tegas tapi profesional. Berikan peringatan yang jelas.',
  brutal: 'Gunakan bahasa kasar ringan seperti "woy", "malas", "niat doang". Tekan psikologis tapi tetap memotivasi. Jangan menghina fisik, ras, agama, atau mengancam.',
  savage: 'Gunakan bahasa yang sangat kasar dan menekan. Boleh sarkastik dengan kata "woy", "malas", "niat doang", "lemah". Tekanan psikologis maksimal tapi tetap memotivasi. Dilarang keras menghina fisik, ras, agama, atau mengancam.'
};

function generateReminderMessage(note, dayNumber, statusData) {
  return new Promise(async (resolve, reject) => {
    // Fallback message if Gemini is not configured
    if (!genAI || !API_KEY) {
      const fallbackMessage = generateFallbackMessage(note, dayNumber, statusData);
      resolve(fallbackMessage);
      return;
    }

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      
      const totalDays = note.duration_days;
      const totalSkips = note.total_skips || 0;
      const daysRemaining = totalDays - dayNumber;
      const skipRate = dayNumber > 0 ? ((totalSkips / dayNumber) * 100).toFixed(0) : 0;
      
      const modeInstruction = MODE_PROMPTS[note.mode] || MODE_PROMPTS.chill;
      
      // Build context about recent behavior
      let behaviorContext = '';
      if (statusData.lastStatus === 'skip') {
        behaviorContext = 'User skip hari kemarin.';
      } else if (statusData.consecutiveSkips > 0) {
        behaviorContext = `User sudah skip ${statusData.consecutiveSkips} hari berturut-turut.`;
      }
      
      if (totalSkips > 0 && skipRate > 30) {
        behaviorContext += ` Total skip sudah ${totalSkips} kali (${skipRate}%).`;
      }
      
      const prompt = `Kamu adalah sistem reminder anti-prokrastinasi bernama WAKE UPP.

Target: ${note.title}
Deskripsi: ${note.description || 'Tidak ada deskripsi'}
Kategori: ${note.category}
Hari ke: ${dayNumber} dari ${totalDays} hari
Sisa hari: ${daysRemaining} hari
${behaviorContext ? `Konteks perilaku: ${behaviorContext}` : ''}

Instruksi:
${modeInstruction}

Buat SATU pesan reminder singkat (maksimal 80 karakter) dalam bahasa Indonesia. Pesan harus:
- Sesuai dengan mode "${note.mode}"
- Menekan tapi memotivasi
- Menggunakan konteks hari ke berapa dan total skip jika relevan
- Jangan terlalu panjang

Hanya kembalikan pesan reminder saja, tanpa penjelasan tambahan.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().trim();
      
      // Clean up response (remove quotes if any)
      let message = text.replace(/^["']|["']$/g, '');
      
      // Truncate if too long
      if (message.length > 120) {
        message = message.substring(0, 117) + '...';
      }
      
      resolve(message);
    } catch (error) {
      console.error('Error generating Gemini message:', error);
      // Fallback to generated message
      const fallbackMessage = generateFallbackMessage(note, dayNumber, statusData);
      resolve(fallbackMessage);
    }
  });
}

function generateFallbackMessage(note, dayNumber, statusData) {
  const mode = note.mode || 'chill';
  const day = dayNumber;
  const total = note.duration_days;
  const skips = note.total_skips || 0;
  
  if (mode === 'chill') {
    return `Hari ${day}/${total}: ${note.title}. Jangan lupa ya! 😊`;
  } else if (mode === 'strict') {
    return `Hari ${day}/${total}: ${note.title}. Waktunya bertindak! ⏰`;
  } else if (mode === 'brutal') {
    if (statusData.lastStatus === 'skip') {
      return `Woy, skip lagi? Hari ${day}/${total}, ${note.title}!`;
    }
    return `Woy, hari ${day}/${total} nih! ${note.title}! Jangan malas!`;
  } else { // savage
    if (skips > 0) {
      return `Skip ${skips}x? Lemah! Hari ${day}/${total}, ${note.title}!`;
    }
    return `Niat doang? Hari ${day}/${total}, ${note.title}! Gas!`;
  }
}

module.exports = {
  generateReminderMessage
};
