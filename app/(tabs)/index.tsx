import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Task } from '@/constants/types';

const mockTasks: Task[] = [
  { id: '1', title: 'Prova de PPDM', date: '15/06/2026', category: 'Prova', image: require('@/assets/images/Prova.png.png') },
  { id: '2', title: 'Entrega de BCD', date: '18/06/2026', category: 'Trabalho', image: require('@/assets/images/Trabalho.png.png') },
  { id: '3', title: 'Exercício de React Native', date: '12/06/2026', category: 'Atividade', image: require('@/assets/images/Atividade.png.png') },
];

export default function HomeScreen() {
  const router = useRouter();

  const renderItem = ({ item }: { item: Task }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push({
        pathname: `/details/${item.id}`,
        params: { title: item.title, date: item.date, category: item.category }
      })}
    >
      <Image source={item.image} style={styles.taskImage} />
      <View style={styles.infoContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.taskTitle}>{item.title}</Text>
          <Text style={styles.taskSub}>{item.date} • {item.category}</Text>
        </View>
        <Text style={styles.arrow}>➔</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={mockTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listPadding}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  listPadding: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  taskImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  taskTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  taskSub: { fontSize: 14, color: '#666', marginTop: 4 },
  arrow: { fontSize: 20, color: '#007AFF', marginLeft: 12 }
});