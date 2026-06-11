import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function DetailsScreen() {
  // Captura os dados passados por parâmetro na navegação
  const { id, title, date, category } = useLocalSearchParams();

  return (
    
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>ID da Tarefa:</Text>
        <Text style={styles.value}>{id}</Text>

        <Text style={styles.label}>Título:</Text>
        <Text style={styles.titleValue}>{title}</Text>

        <Text style={styles.label}>Prazo:</Text>
        <Text style={styles.value}>{date}</Text>

        <Text style={styles.label}>Categoria:</Text>
        <Text style={styles.badge}>{category}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20, justifyContent: 'center' },
  card: { backgroundColor: '#fff', padding: 24, borderRadius: 12, elevation: 3 },
  label: { fontSize: 12, color: '#999', textTransform: 'uppercase', marginTop: 12, fontWeight: 'bold' },
  value: { fontSize: 16, color: '#333', marginTop: 2 },
  titleValue: { fontSize: 22, fontWeight: 'bold', color: '#007AFF', marginTop: 2 },
  badge: { 
    fontSize: 14, 
    color: '#fff', 
    backgroundColor: '#f0290b', 
    alignSelf: 'flex-start', 
    paddingHorizontal: 12, 
    paddingVertical: 4, 
    borderRadius: 16, 
    marginTop: 6 
  }
});