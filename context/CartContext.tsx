import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

export type Produto = {
  id: string;
  nome: string;
  preco: number;
};

type CartItem = Produto & {
  quantidade: number;
};

type CartContextData = {
  itens: CartItem[];
  quantidadeItens: number;
  total: number;
  addToCart: (produto: Produto) => void;
};

const CartContext = createContext<CartContextData | null>(null);

export function CartProvider({ children }: PropsWithChildren) {
  const [itens, setItens] = useState<CartItem[]>([]);

  const addToCart = useCallback((produto: Produto) => {
    setItens((estadoAtual) => {
      const itemExistente = estadoAtual.find((item) => item.id === produto.id);

      if (itemExistente) {
        return estadoAtual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }

      return [...estadoAtual, { ...produto, quantidade: 1 }];
    });
  }, []);

  const total = useMemo(
    () =>
      itens.reduce(
        (acumulador, item) => acumulador + item.preco * item.quantidade,
        0
      ),
    [itens]
  );

  const quantidadeItens = useMemo(
    () => itens.reduce((acumulador, item) => acumulador + item.quantidade, 0),
    [itens]
  );

  const value = useMemo(
    () => ({
      itens,
      quantidadeItens,
      total,
      addToCart,
    }),
    [addToCart, itens, quantidadeItens, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart precisa ser usado dentro de CartProvider');
  }

  return context;
}
