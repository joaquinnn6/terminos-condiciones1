import { View, StyleSheet } from 'react-native';
import TermsAndConditions from '../../src/screens/TermsAndConditions';

export default function TermsTab() {
  return (
    <View style={styles.container}>
      <TermsAndConditions onAccept={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
});
