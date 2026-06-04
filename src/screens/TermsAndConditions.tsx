import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import terms from '../data/termsContent';

type Props = {
  onAccept?: () => void;
  showAccept?: boolean;
};

const STORAGE_KEY = 'termsAccepted_v1';

const TermsAndConditions: React.FC<Props> = ({ onAccept, showAccept = true }) => {
  const router = useRouter();
  const [canAccept, setCanAccept] = React.useState(false);
  const [viewportHeight, setViewportHeight] = React.useState(0);
  const [contentHeight, setContentHeight] = React.useState(0);

  const handleAccept = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, 'true');
    } catch (e) {
      // ignore
    }
    if (onAccept) onAccept();
  };

  const updateCanAccept = (contentOffsetY: number, layoutHeight: number, contentHeight: number) => {
    const paddingToBottom = 24;
    const reachedBottom = layoutHeight + contentOffsetY >= contentHeight - paddingToBottom;
    setCanAccept(reachedBottom);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => {}} style={styles.backButton} hitSlop={10}>
          <Text style={styles.backButtonText}>← Volver</Text>
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={styles.scroll}
        onScroll={({ nativeEvent }) => {
          updateCanAccept(
            nativeEvent.contentOffset.y,
            nativeEvent.layoutMeasurement.height,
            nativeEvent.contentSize.height,
          );
        }}
        onContentSizeChange={(_, contentHeight) => {
          setContentHeight(contentHeight);
          if (viewportHeight > 0 && contentHeight <= viewportHeight) {
            setCanAccept(true);
          }
        }}
        onLayout={({ nativeEvent }) => {
          setViewportHeight(nativeEvent.layout.height);
          if (contentHeight > 0 && contentHeight <= nativeEvent.layout.height) {
            setCanAccept(true);
          }
        }}
        scrollEventThrottle={16}
      >
        <Text style={styles.title}>Términos y Condiciones</Text>
        <Text style={styles.content}>{terms}</Text>
      </ScrollView>
      {showAccept && (
        <View style={styles.footer}>
          <Pressable
            onPress={handleAccept}
            disabled={!canAccept}
            style={[styles.acceptButton, !canAccept && styles.acceptButtonDisabled]}
          >
            <Text style={[styles.acceptButtonText, !canAccept && styles.acceptButtonTextDisabled]}>
              {canAccept ? 'Aceptar y continuar' : 'Debes llegar al final para aceptar'}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 2,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  scroll: { paddingHorizontal: 16, paddingTop: 4 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 12 },
  content: { fontSize: 14, lineHeight: 20, color: '#333' },
  footer: { paddingHorizontal: 12, paddingTop: 12, paddingBottom: 20, borderTopWidth: 1, borderTopColor: '#eee' },
  acceptButton: {
    backgroundColor: '#111827',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  acceptButtonDisabled: {
    backgroundColor: '#9ca3af',
    opacity: 0.65,
  },
  acceptButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  acceptButtonTextDisabled: {
    color: '#f3f4f6',
  },
});

export default TermsAndConditions;
