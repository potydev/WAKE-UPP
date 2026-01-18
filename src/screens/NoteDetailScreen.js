import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import axios from 'axios';
import { API_URL } from '../config';

export default function NoteDetailScreen({ route, navigation }) {
  const { noteId } = route.params;
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentDay, setCurrentDay] = useState(1);

  useEffect(() => {
    loadNote();
  }, []);

  const loadNote = async () => {
    try {
      const response = await axios.get(`${API_URL}/notes/${noteId}`);
      setNote(response.data);
      
      // Calculate current day
      const createdAt = new Date(response.data.created_at);
      const daysDiff = Math.floor((new Date() - createdAt) / (1000 * 60 * 60 * 24));
      setCurrentDay(Math.min(daysDiff + 1, response.data.duration_days));
    } catch (error) {
      console.error('Error loading note:', error);
      Alert.alert('Error', 'Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  const handleStatus = async (status) => {
    try {
      await axios.post(`${API_URL}/notes/${noteId}/status`, {
        day_number: currentDay,
        status,
      });
      
      Alert.alert('Sukses', `Status diupdate ke ${status}`);
      loadNote();
    } catch (error) {
      console.error('Error updating status:', error);
      Alert.alert('Error', 'Gagal update status');
    }
  };

  if (loading || !note) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Memuat...</Text>
      </View>
    );
  }

  const progress = (currentDay / note.duration_days) * 100;
  const getModeColor = (mode) => {
    switch (mode) {
      case 'chill': return '#4CAF50';
      case 'strict': return '#FF9800';
      case 'brutal': return '#F44336';
      case 'savage': return '#9C27B0';
      default: return '#666';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{note.title}</Text>
        <View style={[styles.modeBadge, { backgroundColor: getModeColor(note.mode) }]}>
          <Text style={styles.modeText}>{note.mode.toUpperCase()}</Text>
        </View>
      </View>

      {note.description && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>{note.description}</Text>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Info</Text>
        <Text style={styles.infoText}>Kategori: {note.category}</Text>
        <Text style={styles.infoText}>Durasi: {note.duration_days} hari</Text>
        <Text style={styles.infoText}>
          Reminder: {String(note.reminder_hour).padStart(2, '0')}:{String(note.reminder_minute).padStart(2, '0')}
        </Text>
        <Text style={styles.infoText}>Total Skip: {note.total_skips || 0}x</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progress</Text>
        <Text style={styles.progressText}>Hari {currentDay} dari {note.duration_days}</Text>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Aksi Hari Ini</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.actionButton, styles.doneButton]}
            onPress={() => handleStatus('done')}
          >
            <Text style={styles.actionButtonText}>✓ DONE</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.skipButton]}
            onPress={() => {
              Alert.alert(
                'Skip?',
                'Yakin mau skip hari ini? Sistem akan mengirim reminder brutal.',
                [
                  { text: 'Batal', style: 'cancel' },
                  { text: 'Skip', style: 'destructive', onPress: () => handleStatus('skip') },
                ]
              );
            }}
          >
            <Text style={styles.actionButtonText}>✗ SKIP</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingText: {
    color: '#fff',
    textAlign: 'center',
    marginTop: 50,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  modeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  modeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  description: {
    color: '#ccc',
    fontSize: 14,
    lineHeight: 20,
  },
  infoText: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 5,
  },
  progressText: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 10,
  },
  progressContainer: {
    height: 10,
    backgroundColor: '#333',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 5,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  progressPercent: {
    color: '#888',
    fontSize: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  doneButton: {
    backgroundColor: '#4CAF50',
  },
  skipButton: {
    backgroundColor: '#F44336',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
