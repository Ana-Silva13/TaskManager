import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TouchableOpacity, 
  Alert, 
  TextInput, 
  Modal, 
  Button,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface Task {
  id: string;
  title: string;
  date: string;
  category: 'Trabalho' | 'Prova' | 'Atividade';
}

const initialTasks: Task[] = [
  { id: '1', title: 'Prova de PPDM', date: '15/06/2026', category: 'Prova' },
  { id: '2', title: 'Entrega de BCD', date: '18/06/2026', category: 'Trabalho' },
  { id: '3', title: 'Exercício de React Native', date: '12/06/2026', category: 'Atividade' },
];

export default function HomeScreen() {
  const navigation = useNavigation();
  
  // Estados do Aplicativo
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'Todos' | 'Trabalho' | 'Prova' | 'Atividade'>('Todos');

  // Estados para o Modal de Detalhes
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Estados do Formulário de Cadastro
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newCategory, setNewCategory] = useState<'Trabalho' | 'Prova' | 'Atividade'>('Atividade');

  // Mensagem de Boas-Vindas
  useEffect(() => {
    Alert.alert('Sesi Task Manager', 'Bem-vindo de volta ao seu gerenciador escolar!');
  }, []);

  // Abrir detalhes da tarefa
  const handleOpenDetails = (task: Task) => {
    setSelectedTask(task);
    setDetailModalVisible(true);
  };

  const handleDeleteTask = (id: string, title: string) => {
    Alert.alert(
      'Excluir Tarefa',
      `Tem certeza que deseja remover a tarefa "${title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive', 
          onPress: () => {
            setTasks(currentTasks => currentTasks.filter(task => task.id !== id));
            setDetailModalVisible(false); // Fecha o modal de detalhes
            setSelectedTask(null); // Limpa a tarefa selecionada
          } 
        }
      ]
    );
  };

  // Função de Adicionar Nova Tarefa
  const handleAddTask = () => {
    if (!newTitle.trim() || !newDate.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    const newTask: Task = {
      id: String(Date.now()), 
      title: newTitle.trim(),
      date: newDate.trim(),
      category: newCategory
    };

    setTasks(currentTasks => [newTask, ...currentTasks]);
    
    setNewTitle('');
    setNewDate('');
    setNewCategory('Atividade');
    setModalVisible(false);
  };

  // Filtro de Busca + Categorias
  const filteredTasks = tasks.filter(task => {
    const matchesFilter = selectedFilter === 'Todos' || task.category === selectedFilter;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Retorna a cor de fundo da tag baseado na categoria (igual à imagem)
  const getCategoryStyle = (category: string) => {
    switch(category) {
      case 'Trabalho': return { bg: '#FFE5E5', text: '#D32F2F' };
      case 'Prova': return { bg: '#EFE5FF', text: '#7B1FA2' };
      case 'Atividade': return { bg: '#E5FBE5', text: '#388E3C' };
      default: return { bg: '#E0E0E0', text: '#666' };
    }
  };

  // Renderização de cada item da lista
  const renderItem = ({ item }: { item: Task }) => {
    const colors = getCategoryStyle(item.category);
    return (
      <TouchableOpacity 
        style={styles.card} 
        onPress={() => handleOpenDetails(item)}
        activeOpacity={0.7}
      >
        <View style={styles.taskInfo}>
          <Text style={styles.taskTitle}>{item.title}</Text>
          <Text style={styles.taskSub}>{item.date}</Text>
          <View style={[styles.tag, { backgroundColor: colors.bg }]}>
            <Text style={[styles.tagText, { color: colors.text }]}>{item.category}</Text>
          </View>
        </View>
        <Text style={styles.arrowIcon}>›</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      <Text style={styles.headerTitle}>Todos</Text>

      {/* Campo de Busca Estilizado */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchBar}
          placeholder="Buscar por título..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Abas de Categorias */}
      <View style={styles.topicContainer}>
        {(['Todos', 'Atividade', 'Prova', 'Trabalho'] as const).map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.topicButton,
              selectedFilter === filter && styles.topicButtonActive
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text style={[
              styles.topicButtonText,
              selectedFilter === filter && styles.topicButtonTextActive
            ]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Lista Principal */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listPadding}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma tarefa encontrada.</Text>
        }
      />

      {/* Botão Flutuante (FAB) */}
      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* MODAL DE DETALHES (ONDE FICA O BOTÃO EXCLUIR QUE FUNCIONA) */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={detailModalVisible}
        onRequestClose={() => setDetailModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Detalhes da Tarefa</Text>
            
            {selectedTask && (
              <View style={styles.detailBody}>
                <Text style={styles.detailLabel}>Título</Text>
                <Text style={styles.detailValue}>{selectedTask.title}</Text>

                <Text style={styles.detailLabel}>Data de Entrega</Text>
                <Text style={styles.detailValue}>{selectedTask.date}</Text>

                <Text style={styles.detailLabel}>Categoria</Text>
                <View style={[styles.tag, { backgroundColor: getCategoryStyle(selectedTask.category).bg, alignSelf: 'flex-start', marginTop: 4 }]}>
                  <Text style={[styles.tagText, { color: getCategoryStyle(selectedTask.category).text, fontSize: 14 }]}>
                    {selectedTask.category}
                  </Text>
                </View>
                
                <View style={styles.modalActionsVertical}>
                  <TouchableOpacity 
                    style={styles.detailDeleteButton}
                    onPress={() => handleDeleteTask(selectedTask.id, selectedTask.title)}
                  >
                    <Text style={styles.detailDeleteButtonText}>Excluir Tarefa 🗑️</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.detailCloseButton}
                    onPress={() => setDetailModalVisible(false)}
                  >
                    <Text style={styles.detailCloseButtonText}>Fechar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </View>
      </Modal>

      {/* Modal de Cadastro */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nova Tarefa Escolar</Text>

            <TextInput
              style={styles.input}
              placeholder="Título (Ex: Entrega de BCD)"
              value={newTitle}
              onChangeText={setNewTitle}
            />

            <TextInput
              style={styles.input}
              placeholder="Data (Ex: 20/06/2026)"
              value={newDate}
              onChangeText={setNewDate}
            />

            <Text style={styles.labelSelection}>Selecione a Categoria:</Text>
            <View style={styles.categoryContainer}>
              {(['Trabalho', 'Prova', 'Atividade'] as const).map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.categoryButton, newCategory === cat && styles.categoryButtonActive]}
                  onPress={() => setNewCategory(cat)}
                >
                  <Text style={[styles.categoryButtonText, newCategory === cat && styles.categoryButtonTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalActions}>
              <Button title="Cancelar" color="#ff3b30" onPress={() => setModalVisible(false)} />
              <Button title="Salvar" color="#1D3557" onPress={handleAddTask} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1D3557',
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 10
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E9ECEF',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
  },
  searchIcon: { fontSize: 16, marginRight: 8, color: '#6C757D' },
  searchBar: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333'
  },
  topicContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 20,
    gap: 8
  },
  topicButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFF',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  topicButtonActive: {
    backgroundColor: '#1D3557',
  },
  topicButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#495057',
  },
  topicButtonTextActive: {
    color: '#FFF',
  },
  listPadding: { paddingHorizontal: 16, paddingBottom: 90 },
  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: 18, fontWeight: '700', color: '#2B2D42', marginBottom: 4 },
  taskSub: { fontSize: 14, color: '#8D99AE', marginBottom: 8 },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start'
  },
  tagText: { fontSize: 12, fontWeight: 'bold' },
  arrowIcon: { fontSize: 22, color: '#BDE0FE', fontWeight: '300', marginLeft: 10 },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 40, fontSize: 16 },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    backgroundColor: '#1D3557',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1D3557',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  fabText: { color: '#FFF', fontSize: 32, fontWeight: '300', marginTop: -4 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#FFF', padding: 24, borderRadius: 24, width: '85%', elevation: 10 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#1D3557', textAlign: 'center' },
  input: { backgroundColor: '#F1F3F5', padding: 14, borderRadius: 12, marginBottom: 14, fontSize: 16, color: '#333' },
  labelSelection: { fontSize: 14, fontWeight: 'bold', color: '#495057', marginBottom: 10, marginTop: 4 },
  categoryContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25, gap: 4 },
  categoryButton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: '#1D3557' },
  categoryButtonActive: { backgroundColor: '#1D3557' },
  categoryButtonText: { color: '#1D3557', fontWeight: '600', fontSize: 13 },
  categoryButtonTextActive: { color: '#FFF' },
  modalActions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 },
  
  // Estilos da Janela de Detalhes Premium
  detailBody: { marginTop: 5 },
  detailLabel: { fontSize: 12, fontWeight: '700', color: '#ADB5BD', marginTop: 14, textTransform: 'uppercase', letterSpacing: 0.5 },
  detailValue: { fontSize: 18, color: '#2B2D42', fontWeight: '500', marginTop: 2 },
  modalActionsVertical: { marginTop: 30, gap: 10 },
  detailDeleteButton: { backgroundColor: '#E63946', padding: 16, borderRadius: 14, alignItems: 'center' },
  detailDeleteButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  detailCloseButton: { padding: 14, alignItems: 'center' },
  detailCloseButtonText: { color: '#495057', fontWeight: '600', fontSize: 16 }
});