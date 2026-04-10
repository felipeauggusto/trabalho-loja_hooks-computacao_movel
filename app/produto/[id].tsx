import { Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { useCart } from '../../context/CartContext';
import { produtos } from '../../data/produtos';

export default function ProdutoDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart, quantidadeItens, total } = useCart();

  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Produto não encontrado</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: produto.nome }} />

      <View style={styles.card}>
        <Text style={styles.title}>{produto.nome}</Text>
        <Text style={styles.price}>R$ {produto.preco.toFixed(2)}</Text>

        <Pressable style={styles.button} onPress={() => addToCart(produto)}>
          <Text style={styles.buttonText}>Adicionar ao carrinho</Text>
        </Pressable>

        <View style={styles.summary}>
          <Text style={styles.summaryText}>{quantidadeItens} itens no carrinho</Text>
          <Text style={styles.summaryText}>Total: R$ {total.toFixed(2)}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 24,
    gap: 14,
  },
  title: {
    color: '#0f172a',
    fontSize: 30,
    fontWeight: '800',
  },
  price: {
    color: '#1d4ed8',
    fontSize: 24,
    fontWeight: '800',
  },
  button: {
    backgroundColor: '#0f172a',
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '800',
  },
  summary: {
    borderTopColor: '#e2e8f0',
    borderTopWidth: 1,
    marginTop: 8,
    paddingTop: 18,
    gap: 6,
  },
  summaryText: {
    color: '#334155',
    fontSize: 16,
  },
});
