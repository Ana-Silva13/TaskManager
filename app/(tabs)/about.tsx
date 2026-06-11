import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sesi Task Manager</Text>
      <Text style={styles.subtitle}>Versão 1.0 (Aula 1)</Text>
      <View style={styles.devCard}>
        <Text style={styles.devLabel}>Desenvolvido por:</Text>
        <Text style={styles.devName}>Ana Júlia Menezes da Silva</Text>
        <Text style={styles.devSub}>Estudante SESI/SENAI</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  devCard: { backgroundColor: '#fff', padding: 20, borderRadius: 8, width: '100%', alignItems: 'center', elevation: 1 },
  devLabel: { fontSize: 12, color: '#999' },
  devName: { fontSize: 18, fontWeight: 'bold', color: '#333', marginTop: 4 },
  devSub: { fontSize: 14, color: '#666' }
});
