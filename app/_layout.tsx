import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Esconde a barra da Stack nas Tabs para não duplicar cabeçalhos */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="details/[id]" options={{ title: 'Detalhes da Tarefa' }} />
    </Stack>
  );
}
