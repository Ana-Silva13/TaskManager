import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'; // Importado TouchableOpacity

// Recebendo a prop 'navigation' para permitir a navegação de volta
export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Card com as Informações do Estudante */}
      <View style={styles.card}>
        <Text style={styles.avatarEmoji}>👨‍💻</Text>
        
        <Text style={styles.cardTitle}>Informações do Desenvolvedor</Text>
        
        <View style={styles.infoField}>
          <Text style={styles.label}>Nome do Aluno:</Text>
          <Text style={styles.value}>Ana Júlia Menezes da Silva</Text>
        </View>

        <View style={styles.infoField}>
          <Text style={styles.label}>Curso:</Text>
          <Text style={styles.value}>Desenvolvimento de Sistemas</Text>
        </View>

        <View style={styles.infoField}>
          <Text style={styles.label}>Instituição:</Text>
          <Text style={styles.value}>SESI / SENAI</Text>
        </View>

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => navigation.navigate('Login')} // Se preferir apenas voltar a tela anterior, use: navigation.goBack()
        >
          <Text style={styles.buttonText}>Voltar para o Login</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.appVersion}>Sesi Task Manager • Versão 1.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  avatarEmoji: {
    fontSize: 50,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 24,
    textAlign: 'center',
  },
  infoField: {
    width: '100%',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
    paddingBottom: 8,
  },
  label: {
    fontSize: 11,
    color: '#8E8E93',
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 16,
    color: '#1C1C1E',
    marginTop: 4,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#007AFF', 
    width: '100%',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  appVersion: {
    marginTop: 20,
    fontSize: 12,
    color: '#8E8E93',
  },
});