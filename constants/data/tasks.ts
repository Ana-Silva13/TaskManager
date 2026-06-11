export interface Task {
  id: string;
  title: string;
  date: string;
  category: string;
}

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Prova de PPDM',
    date: '2026-06-15',
    category: 'Prova',
  },
  {
    id: '2',
    title: 'Entrega de BCD',
    date: '2026-06-17',
    category: 'Trabalho',
  },
  {
    id: '3',
    title: 'Atividade de Matemática',
    date: '2026-06-18',
    category: 'Atividade',
  },
];

export function getTaskById(id: string) {
  return tasks.find((task) => task.id === id);
}
