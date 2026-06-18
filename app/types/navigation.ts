
export type RootStackParamList = {

  Login: undefined; // Não recebe parâmetros

  MainTabs: { usuario: string }; // Recebe o nome do usuário

};

// Define os tipos de parâmetros para cada aba do Tab Navigator

export type TabParamList = {

  Explorar: { usuario: string }; // Aba Home recebe o usuário

  Favorito: { usuario: string };

  Sobre: { usuario: string }; // Aba Perfil recebe o usuário

};

export interface Task {
  id: string;
  title: string;
  date: string;
  category: 'Trabalho' | 'Prova' | 'Atividade';
  image?: any;
}