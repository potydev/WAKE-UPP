import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingScreen({ navigation }) {
  const handleGetStarted = async () => {
    try {
      await AsyncStorage.setItem('onboarded', 'true');
      navigation.replace('Home');
    } catch (error) {
      console.error('Error saving onboarding:', error);
    }
  };

  return (
    <LinearGradient colors={['#000000', '#1a1a1a']} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>WAKE UPP</Text>
        <Text style={styles.subtitle}>Sistem Anti-Prokrastinasi Brutal</Text>
        
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            Kamu sadar butuh reminder yang keras?{'\n'}
            Sistem ini akan galak, sarkas, tapi tetap aman.
          </Text>
          <Text style={styles.infoText}>
            {'\n'}📝 Buat komitmen harian{'\n'}
            ⏰ Dapatkan reminder brutal{'\n'}
            📊 Track progress kamu{'\n'}
            🤖 AI yang galak tapi memotivasi
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
          <Text style={styles.buttonText}>MULAI</Text>
        </TouchableOpacity>

        <Text style={styles.warning}>
          ⚠️ Sistem ini akan menggunakan bahasa kasar ringan untuk memotivasi kamu.
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#ccc',
    marginBottom: 50,
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 20,
    borderRadius: 15,
    marginBottom: 40,
    width: '100%',
  },
  infoText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 30,
    marginBottom: 30,
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  warning: {
    color: '#ff6b6b',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
  },
});
