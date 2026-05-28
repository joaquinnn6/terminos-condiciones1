import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'termsAccepted_v1';

export function useTermsAccepted() {
  const [accepted, setAccepted] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((v) => {
        if (!mounted) return;
        setAccepted(v === 'true');
      })
      .catch(() => mounted && setAccepted(false));
    return () => {
      mounted = false;
    };
  }, []);

  const accept = useCallback(async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, 'true');
      setAccepted(true);
    } catch (e) {
      // ignore
    }
  }, []);

  const reset = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setAccepted(false);
    } catch (e) {
      // ignore
    }
  }, []);

  return { accepted, accept, reset } as const;
}

export async function isTermsAccepted(): Promise<boolean> {
  try {
    const v = await AsyncStorage.getItem(STORAGE_KEY);
    return v === 'true';
  } catch (e) {
    return false;
  }
}

export async function setTermsAccepted(): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, 'true');
  } catch (e) {
    // ignore
  }
}

export async function clearTermsAccepted(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // ignore
  }
}
