import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#f8fafc' },
          headerTintColor: '#0f172a',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#eef2ff' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Loja Hooks' }} />
        <Stack.Screen name="produto/[id]" options={{ title: 'Detalhe do produto' }} />
      </Stack>
    </CartProvider>
  );
}
