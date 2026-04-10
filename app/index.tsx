import { Link } from 'expo-router';
import { useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useCart } from '../context/CartContext';
import { produtos } from '../data/produtos';

export default function HomeScreen() {
  const [busca, setBusca] = useState('');
  const inputRef = useRef<TextInput>(null);
  const { itens, quantidadeItens, total } = useCart();

  const produtosFiltrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <View style={styles.hero}>
              <Text style={styles.title}>Loja</Text>
            </View>

            <View style={styles.searchCard}>
              <TextInput
                ref={inputRef}
                value={busca}
                onChangeText={setBusca}
                placeholder="Buscar produto"
                placeholderTextColor="#64748b"
                style={styles.input}
              />
              <Pressable
                onPress={() => inputRef.current?.focus()}
                style={styles.secondaryButton}
              >
                <Text style={styles.secondaryButtonText}>Buscar</Text>
              </Pressable>
            </View>

            <View style={styles.cartCard}>
              <Text style={styles.cartTitle}>Carrinho</Text>
              <Text style={styles.cartInfo}>{quantidadeItens} itens</Text>
              <Text style={styles.cartInfo}>{itens.length} produtos</Text>
              <Text style={styles.cartTotal}>Total: R$ {total.toFixed(2)}</Text>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <Link
            href={{ pathname: '/produto/[id]', params: { id: item.id } }}
            asChild
          >
            <Pressable style={styles.productCard}>
              <View>
                <Text style={styles.productName}>{item.nome}</Text>
                <Text style={styles.productPrice}>R$ {item.preco.toFixed(2)}</Text>
              </View>
              <Text style={styles.linkText}>Abrir</Text>
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhum produto encontrado.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
  },
  content: {
    padding: 20,
    gap: 14,
  },
  hero: {
    backgroundColor: '#0f172a',
    borderRadius: 24,
    padding: 24,
    marginBottom: 2,
  },
  title: {
    color: '#f8fafc',
    fontSize: 30,
    fontWeight: '800',
  },
  searchCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  input: {
    borderColor: '#cbd5e1',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#0f172a',
    fontSize: 16,
    backgroundColor: '#f8fafc',
  },
  secondaryButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#e2e8f0',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: '#0f172a',
    fontWeight: '700',
  },
  cartCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    gap: 8,
  },
  cartTitle: {
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '800',
  },
  cartInfo: {
    color: '#475569',
    fontSize: 15,
  },
  cartTotal: {
    color: '#1d4ed8',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 4,
  },
  productCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  productName: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '700',
  },
  productPrice: {
    color: '#475569',
    fontSize: 15,
    marginTop: 4,
  },
  linkText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '700',
  },
  emptyState: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    color: '#64748b',
    fontSize: 15,
  },
});
