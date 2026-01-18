const cron = require('node-cron');
const { getDb } = require('./database');
const { generateReminderMessage } = require('./gemini');
require('dotenv').config();

// This is a simplified scheduler for demo purposes
// In production, you'd want a more robust solution with job queues

async function checkAndSendReminders() {
  const db = getDb();
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const today = now.toISOString().split('T')[0];
  
  // Find all notes that need reminders at this time
  const sql = `SELECT * FROM notes 
               WHERE reminder_hour = ? AND reminder_minute = ?`;
  
  db.all(sql, [currentHour, currentMinute], async (err, notes) => {
    if (err) {
      console.error('Error fetching notes for reminders:', err);
      return;
    }
    
    for (const note of notes) {
      await processNoteReminder(db, note, today);
    }
  });
}

async function processNoteReminder(db, note, today) {
  // Calculate current day number
  const createdAt = new Date(note.created_at);
  const daysDiff = Math.floor((new Date() - createdAt) / (1000 * 60 * 60 * 24));
  const currentDay = daysDiff + 1;
  
  if (currentDay > note.duration_days) {
    return; // Note has expired
  }
  
  // Check if status for today already exists
  db.get('SELECT * FROM daily_status WHERE note_id = ? AND day_number = ?', 
    [note.id, currentDay], async (err, status) => {
      if (err) {
        console.error('Error checking status:', err);
        return;
      }
      
      // Only send reminder if status is not 'done'
      if (!status || status.status !== 'done') {
        // Get status context for AI
        const statusData = await getStatusContext(db, note.id, currentDay);
        
        // Generate reminder message
        const message = await generateReminderMessage(note, currentDay, statusData);
        
        // Save to reminder history
        db.run('INSERT INTO reminder_history (note_id, day_number, message) VALUES (?, ?, ?)',
          [note.id, currentDay, message], (err) => {
            if (err) {
              console.error('Error saving reminder:', err);
            }
          });
        
        // In production, send push notification here
        console.log(`[REMINDER] Note #${note.id} (${note.title}): ${message}`);
        console.log(`[INFO] Day ${currentDay}/${note.duration_days}, Mode: ${note.mode}`);
      }
    });
}

function getStatusContext(db, noteId, currentDay) {
  return new Promise((resolve) => {
    db.get('SELECT status FROM daily_status WHERE note_id = ? AND day_number = ?', 
      [noteId, currentDay - 1], (err, lastStatus) => {
        if (err) {
          resolve({ lastStatus: null, consecutiveSkips: 0 });
          return;
        }
        
        // Count consecutive skips
        db.all('SELECT status FROM daily_status WHERE note_id = ? AND day_number < ? ORDER BY day_number DESC LIMIT 5',
          [noteId, currentDay], (err, recentStatuses) => {
            if (err) {
              resolve({ lastStatus: lastStatus?.status || null, consecutiveSkips: 0 });
              return;
            }
            
            let consecutiveSkips = 0;
            for (const s of recentStatuses) {
              if (s.status === 'skip') {
                consecutiveSkips++;
              } else {
                break;
              }
            }
            
            resolve({ 
              lastStatus: lastStatus?.status || null, 
              consecutiveSkips 
            });
          });
      });
  });
}

// Run scheduler every minute (for testing)
// In production, run at specific times
if (require.main === module) {
  console.log('Starting reminder scheduler...');
  console.log('Note: This is a demo scheduler. In production, configure cron jobs appropriately.');
  
  // Check every minute (for demo)
  cron.schedule('* * * * *', () => {
    checkAndSendReminders();
  });
  
  console.log('Scheduler is running. Checking for reminders every minute.');
}

module.exports = {
  checkAndSendReminders,
  processNoteReminder
};
