import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';
import { API_URL } from '../config';

export default function HomeScreen({ navigation }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotes();
    const unsubscribe = navigation.addListener('focus', () => {
      loadNotes();
    });
    return unsubscribe;
  }, [navigation]);

  const loadNotes = async () => {
    try {
      const response = await axios.get(`${API_URL}/notes`);
      setNotes(response.data);
    } catch (error) {
      console.error('Error loading notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProgress = (note) => {
    // This would be calculated from daily_status in production
    return 0; // Placeholder
  };

  const getModeColor = (mode) => {
    switch (mode) {
      case 'chill': return '#4CAF50';
      case 'strict': return '#FF9800';
      case 'brutal': return '#F44336';
      case 'savage': return '#9C27B0';
      default: return '#666';
    }
  };

  const renderNote = ({ item }) => {
    const progress = getProgress(item);
    
    return (
      <TouchableOpacity 
        style={styles.noteCard}
        onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
      >
        <View style={styles.noteHeader}>
          <Text style={styles.noteTitle}>{item.title}</Text>
          <View style={[styles.modeBadge, { backgroundColor: getModeColor(item.mode) }]}>
            <Text style={styles.modeText}>{item.mode.toUpperCase()}</Text>
          </View>
        </View>
        
        <Text style={styles.noteCategory}>{item.category}</Text>
        <Text style={styles.noteDuration}>
          {item.duration_days} hari • Reminder: {String(item.reminder_hour).padStart(2, '0')}:{String(item.reminder_minute).padStart(2, '0')}
        </Text>
        
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        
        <Text style={styles.skipCount}>Skip: {item.total_skips || 0}x</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1a1a1a', '#000000']} style={styles.header}>
        <Text style={styles.headerTitle}>Komitmen Kamu</Text>
        <Text style={styles.headerSubtitle}>Total: {notes.length} komitmen</Text>
      </LinearGradient>

      <FlatList
        data={notes}
        renderItem={renderNote}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadNotes} tintColor="#fff" />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Belum ada komitmen.</Text>
            <Text style={styles.emptySubtext}>Buat komitmen baru untuk memulai!</Text>
          </View>
        }
      />

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('CreateNote')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ccc',
  },
  list: {
    padding: 15,
  },
  noteCard: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#fff',
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  modeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
  },
  modeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  noteCategory: {
    color: '#888',
    fontSize: 12,
    marginBottom: 5,
  },
  noteDuration: {
    color: '#aaa',
    fontSize: 12,
    marginBottom: 10,
  },
  progressContainer: {
    height: 6,
    backgroundColor: '#333',
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 3,
  },
  skipCount: {
    color: '#ff6b6b',
    fontSize: 11,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 5,
  },
  emptySubtext: {
    color: '#888',
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: {
    fontSize: 32,
    color: '#000',
    fontWeight: 'bold',
  },
});
