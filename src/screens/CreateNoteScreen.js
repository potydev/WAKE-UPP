import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Modal } from 'react-native';
import axios from 'axios';
import { API_URL } from '../config';

const CATEGORIES = ['workout', 'belajar', 'kerja', 'hobi', 'lainnya'];
const MODES = ['chill', 'strict', 'brutal', 'savage'];

export default function CreateNoteScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [durationDays, setDurationDays] = useState('7');
  const [reminderHour, setReminderHour] = useState('08');
  const [reminderMinute, setReminderMinute] = useState('00');
  const [mode, setMode] = useState(MODES[0]);
  const [loading, setLoading] = useState(false);
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [modeModalVisible, setModeModalVisible] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Judul harus diisi!');
      return;
    }

    const duration = parseInt(durationDays);
    if (isNaN(duration) || duration < 1 || duration > 365) {
      Alert.alert('Error', 'Durasi harus antara 1-365 hari');
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_URL}/notes`, {
        title: title.trim(),
        description: description.trim(),
        category,
        duration_days: duration,
        reminder_hour: parseInt(reminderHour),
        reminder_minute: parseInt(reminderMinute),
        mode,
      });

      Alert.alert('Sukses', 'Komitmen berhasil dibuat!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      console.error('Error creating note:', error);
      Alert.alert('Error', 'Gagal membuat komitmen. Pastikan backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.label}>Judul Komitmen *</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Contoh: Belajar matematika"
          placeholderTextColor="#666"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Deskripsi</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Deskripsi komitmen kamu..."
          placeholderTextColor="#666"
          multiline
          numberOfLines={3}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Kategori</Text>
        <TouchableOpacity 
          style={styles.pickerButton}
          onPress={() => setCategoryModalVisible(true)}
        >
          <Text style={styles.pickerButtonText}>{category}</Text>
          <Text style={styles.pickerArrow}>▼</Text>
        </TouchableOpacity>
        <Modal
          visible={categoryModalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setCategoryModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Pilih Kategori</Text>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.modalOption, category === cat && styles.modalOptionSelected]}
                  onPress={() => {
                    setCategory(cat);
                    setCategoryModalVisible(false);
                  }}
                >
                  <Text style={[styles.modalOptionText, category === cat && styles.modalOptionTextSelected]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={styles.modalClose}
                onPress={() => setCategoryModalVisible(false)}
              >
                <Text style={styles.modalCloseText}>Batal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Durasi (hari)</Text>
        <TextInput
          style={styles.input}
          value={durationDays}
          onChangeText={setDurationDays}
          keyboardType="numeric"
          placeholder="7"
          placeholderTextColor="#666"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Jam Reminder</Text>
        <View style={styles.timeContainer}>
          <TextInput
            style={[styles.input, styles.timeInput]}
            value={reminderHour}
            onChangeText={setReminderHour}
            keyboardType="numeric"
            maxLength={2}
            placeholder="08"
            placeholderTextColor="#666"
          />
          <Text style={styles.timeSeparator}>:</Text>
          <TextInput
            style={[styles.input, styles.timeInput]}
            value={reminderMinute}
            onChangeText={setReminderMinute}
            keyboardType="numeric"
            maxLength={2}
            placeholder="00"
            placeholderTextColor="#666"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Mode Reminder</Text>
        <TouchableOpacity 
          style={styles.pickerButton}
          onPress={() => setModeModalVisible(true)}
        >
          <Text style={styles.pickerButtonText}>{mode.toUpperCase()}</Text>
          <Text style={styles.pickerArrow}>▼</Text>
        </TouchableOpacity>
        <Modal
          visible={modeModalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setModeModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Pilih Mode</Text>
              {MODES.map((m) => (
                <TouchableOpacity
                  key={m}
                  style={[styles.modalOption, mode === m && styles.modalOptionSelected]}
                  onPress={() => {
                    setMode(m);
                    setModeModalVisible(false);
                  }}
                >
                  <Text style={[styles.modalOptionText, mode === m && styles.modalOptionTextSelected]}>
                    {m.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={styles.modalClose}
                onPress={() => setModeModalVisible(false)}
              >
                <Text style={styles.modalCloseText}>Batal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        <Text style={styles.modeHint}>
          {mode === 'chill' && 'Santai dan ramah'}
          {mode === 'strict' && 'Tegas tapi profesional'}
          {mode === 'brutal' && 'Kasar ringan, menekan psikologis'}
          {mode === 'savage' && 'Sangat kasar dan menekan'}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleCreate}
        disabled={loading}
      >
        <Text style={styles.buttonText}>{loading ? 'Membuat...' : 'Buat Komitmen'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1a1a1a',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  pickerButton: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  pickerArrow: {
    color: '#888',
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  modalTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalOption: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  modalOptionSelected: {
    backgroundColor: '#333',
  },
  modalOptionText: {
    color: '#fff',
    fontSize: 16,
  },
  modalOptionTextSelected: {
    fontWeight: 'bold',
    color: '#fff',
  },
  modalClose: {
    marginTop: 20,
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#333',
    borderRadius: 8,
  },
  modalCloseText: {
    color: '#fff',
    fontSize: 16,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeInput: {
    flex: 1,
  },
  timeSeparator: {
    color: '#fff',
    fontSize: 20,
    marginHorizontal: 10,
  },
  modeHint: {
    color: '#888',
    fontSize: 12,
    marginTop: 5,
  },
  button: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
