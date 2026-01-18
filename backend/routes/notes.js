const express = require('express');
const router = express.Router();
const { getDb } = require('../database');

// Get all notes
router.get('/', (req, res) => {
  const db = getDb();
  
  db.all('SELECT * FROM notes ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      console.error('Error fetching notes:', err);
      return res.status(500).json({ error: 'Failed to fetch notes' });
    }
    
    res.json(rows);
  });
});

// Get single note with status
router.get('/:id', (req, res) => {
  const db = getDb();
  const noteId = parseInt(req.params.id);
  
  db.get('SELECT * FROM notes WHERE id = ?', [noteId], (err, note) => {
    if (err) {
      console.error('Error fetching note:', err);
      return res.status(500).json({ error: 'Failed to fetch note' });
    }
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    
    // Get daily statuses
    db.all('SELECT * FROM daily_status WHERE note_id = ? ORDER BY day_number', [noteId], (err, statuses) => {
      if (err) {
        console.error('Error fetching statuses:', err);
        return res.status(500).json({ error: 'Failed to fetch statuses' });
      }
      
      res.json({ ...note, statuses });
    });
  });
});

// Create new note
router.post('/', (req, res) => {
  const db = getDb();
  const { title, description, category, duration_days, reminder_hour, reminder_minute, mode } = req.body;
  
  // Validation
  if (!title || !category || !duration_days || reminder_hour === undefined || reminder_minute === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  if (!['chill', 'strict', 'brutal', 'savage'].includes(mode || 'chill')) {
    return res.status(400).json({ error: 'Invalid mode' });
  }
  
  const sql = `INSERT INTO notes (title, description, category, duration_days, reminder_hour, reminder_minute, mode)
               VALUES (?, ?, ?, ?, ?, ?, ?)`;
  
  db.run(sql, [title, description || '', category, duration_days, reminder_hour, reminder_minute, mode || 'chill'], function(err) {
    if (err) {
      console.error('Error creating note:', err);
      return res.status(500).json({ error: 'Failed to create note' });
    }
    
    res.json({ id: this.lastID, ...req.body });
  });
});

// Update note
router.put('/:id', (req, res) => {
  const db = getDb();
  const noteId = parseInt(req.params.id);
  const { title, description, category, duration_days, reminder_hour, reminder_minute, mode } = req.body;
  
  const sql = `UPDATE notes 
               SET title = ?, description = ?, category = ?, duration_days = ?, 
                   reminder_hour = ?, reminder_minute = ?, mode = ?, updated_at = CURRENT_TIMESTAMP
               WHERE id = ?`;
  
  db.run(sql, [title, description, category, duration_days, reminder_hour, reminder_minute, mode, noteId], (err) => {
    if (err) {
      console.error('Error updating note:', err);
      return res.status(500).json({ error: 'Failed to update note' });
    }
    
    res.json({ success: true });
  });
});

// Delete note
router.delete('/:id', (req, res) => {
  const db = getDb();
  const noteId = parseInt(req.params.id);
  
  // Delete related records first
  db.run('DELETE FROM daily_status WHERE note_id = ?', [noteId], (err) => {
    if (err) {
      console.error('Error deleting statuses:', err);
    }
  });
  
  db.run('DELETE FROM reminder_history WHERE note_id = ?', [noteId], (err) => {
    if (err) {
      console.error('Error deleting reminders:', err);
    }
  });
  
  db.run('DELETE FROM notes WHERE id = ?', [noteId], (err) => {
    if (err) {
      console.error('Error deleting note:', err);
      return res.status(500).json({ error: 'Failed to delete note' });
    }
    
    res.json({ success: true });
  });
});

// Update daily status (done/skip)
router.post('/:id/status', (req, res) => {
  const db = getDb();
  const noteId = parseInt(req.params.id);
  const { day_number, status } = req.body;
  
  if (!day_number || !['done', 'skip'].includes(status)) {
    return res.status(400).json({ error: 'Invalid request' });
  }
  
  const today = new Date().toISOString().split('T')[0];
  
  // Insert or update status
  const sql = `INSERT INTO daily_status (note_id, day_number, status, date)
               VALUES (?, ?, ?, ?)
               ON CONFLICT(note_id, day_number) 
               DO UPDATE SET status = ?, updated_at = CURRENT_TIMESTAMP`;
  
  db.run(sql, [noteId, day_number, status, today, status], function(err) {
    if (err) {
      console.error('Error updating status:', err);
      return res.status(500).json({ error: 'Failed to update status' });
    }
    
    // Update total skips if skip
    if (status === 'skip') {
      db.get('SELECT COUNT(*) as count FROM daily_status WHERE note_id = ? AND status = ?', [noteId, 'skip'], (err, row) => {
        if (!err) {
          db.run('UPDATE notes SET total_skips = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [row.count, noteId]);
        }
      });
    }
    
    res.json({ success: true });
  });
});

// Get reminder history
router.get('/:id/reminders', (req, res) => {
  const db = getDb();
  const noteId = parseInt(req.params.id);
  
  db.all('SELECT * FROM reminder_history WHERE note_id = ? ORDER BY sent_at DESC', [noteId], (err, rows) => {
    if (err) {
      console.error('Error fetching reminders:', err);
      return res.status(500).json({ error: 'Failed to fetch reminders' });
    }
    
    res.json(rows);
  });
});

module.exports = router;