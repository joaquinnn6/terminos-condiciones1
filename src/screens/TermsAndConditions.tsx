import React from 'react';
import { View, Text, StyleSheet, ScrollView, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import terms from '../data/termsContent';

type Props = {
  onAccept?: () => void;
  showAccept?: boolean;
};

const STORAGE_KEY = 'termsAccepted_v1';

const TermsAndConditions: React.FC<Props> = ({ onAccept, showAccept = true }) => {
  const handleAccept = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, 'true');
    } catch (e) {
      // ignore
    }
    if (onAccept) onAccept();
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Términos y Condiciones</Text>
        <Text style={styles.content}>{terms}</Text>
      </ScrollView>
      {showAccept && (
        <View style={styles.footer}>
          <Button title="Aceptar y continuar" onPress={handleAccept} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 16 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
  content: { fontSize: 14, lineHeight: 20, color: '#333' },
  footer: { padding: 12, borderTopWidth: 1, borderTopColor: '#eee' },
});

export default TermsAndConditions;
