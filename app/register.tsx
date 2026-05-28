import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useIsFocused } from '@react-navigation/native';

const STORAGE_KEY = 'termsAccepted_v1';

export default function RegisterScreen() {
  const router = useRouter();
  const [accepted, setAccepted] = useState(false);

  const isFocused = useIsFocused();

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((v) => setAccepted(v === 'true'));
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de usuario</Text>
      <Button title="Leer términos" onPress={() => router.push('/(tabs)?from=register')} />
      <Text style={styles.hint}>{accepted ? 'Términos aceptados' : 'Debes aceptar los términos para registrarte'}</Text>
      <Button title="Registrarme" onPress={() => {/* aquí manejar registro */}} disabled={!accepted} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  hint: { marginVertical: 12, color: '#444' },
});
