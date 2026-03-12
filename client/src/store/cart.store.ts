import { create } from "zustand";

export interface CartItem {
  _id: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

interface CartState {
  cart: CartItem[];

  addToCart: (product: any) => void;
  removeFromCart: (id: string) => void;
  increaseQty: (id: string) => void;
  decreaseQty: (id: string) => void;
  clearCart: () => void;

  totalPrice: () => number;
}

/* Load cart from localStorage */
const getInitialCart = (): CartItem[] => {
  const saved = localStorage.getItem("cart");
  return saved ? JSON.parse(saved) : [];
};

export const useCartStore = create<CartState>((set, get) => ({
  cart: getInitialCart(),

  addToCart: (product) => {
    const cart = get().cart;

    const existing = cart.find((item) => item._id === product._id);

    let updatedCart;

    if (existing) {
      updatedCart = cart.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    set({ cart: updatedCart });
  },

  removeFromCart: (id) => {
    const updatedCart = get().cart.filter((item) => item._id !== id);

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    set({ cart: updatedCart });
  },

  increaseQty: (id) => {
    const updatedCart = get().cart.map((item) =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    set({ cart: updatedCart });
  },

  decreaseQty: (id) => {
    const updatedCart = get().cart
      .map((item) =>
        item._id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0);

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    set({ cart: updatedCart });
  },

  clearCart: () => {
    localStorage.removeItem("cart");
    set({ cart: [] });
  },

  totalPrice: () => {
    return get().cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },
}));