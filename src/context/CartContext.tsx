import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from './AuthContext';

export interface CartItem {
  id: string; // `${productId}__${color}`
  productId: string;
  title: string;
  price: number;
  color: string;
  quantity: number;
  imageUrl: string;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  shippingCost: number;
  totalAmount: number;
  addToCart: (item: Omit<CartItem, 'id'>) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  toastMessage: string | null;
}

const LOCAL_CART_KEY = 'amphitrite_cart_v1';
const SHIPPING_THRESHOLD = 3500000;
const FLAT_SHIPPING = 120000;

const CartContext = createContext<CartContextValue | null>(null);

function makeItemId(productId: string, color: string) {
  return `${productId}_${color}`.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user, authReady } = useAuth();
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Persist guest cart in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota
    }
  }, [items]);

  // Sync with Firestore when user signs in
  useEffect(() => {
    if (!authReady || !user) return;
    let active = true;
    (async () => {
      try {
        const q = query(
          collection(db, 'carts', user.uid, 'items'),
          where('ownerId', '==', user.uid),
          limit(50)
        );
        const snap = await getDocs(q);
        if (!active) return;
        const remoteItems: CartItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            productId: String(data.productId),
            title: String(data.title),
            price: Number(data.price),
            color: String(data.color),
            quantity: Number(data.quantity),
            imageUrl: String(data.imageUrl),
          };
        });
        if (remoteItems.length > 0) {
          setItems(remoteItems);
        } else if (items.length > 0) {
          // Upload local guest items into user's Firestore cart
          for (const it of items) {
            await setDoc(doc(db, 'carts', user.uid, 'items', it.id), {
              productId: it.productId,
              title: it.title.slice(0, 160),
              price: it.price,
              color: it.color.slice(0, 40),
              quantity: Math.min(99, Math.max(1, it.quantity)),
              imageUrl: it.imageUrl.slice(0, 500),
              ownerId: user.uid,
              updatedAt: serverTimestamp(),
            });
          }
        }
      } catch (err) {
        console.error('Cart sync read failed:', err);
      }
    })();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user?.uid]);

  const addToCart = useCallback(
    async (incoming: Omit<CartItem, 'id'>) => {
      const id = makeItemId(incoming.productId, incoming.color);
      const existing = items.find((i) => i.id === id);
      const nextQty = Math.min(99, (existing?.quantity || 0) + incoming.quantity);
      const updatedItem: CartItem = { ...incoming, id, quantity: nextQty };

      setItems((prev) =>
        existing ? prev.map((i) => (i.id === id ? updatedItem : i)) : [...prev, updatedItem]
      );
      showToast(`«${incoming.title}» به سبد خرید اضافه شد.`);

      if (user) {
        try {
          const docRef = doc(db, 'carts', user.uid, 'items', id);
          if (existing) {
            await updateDoc(docRef, {
              quantity: nextQty,
              color: incoming.color.slice(0, 40),
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(docRef, {
              productId: incoming.productId,
              title: incoming.title.slice(0, 160),
              price: incoming.price,
              color: incoming.color.slice(0, 40),
              quantity: nextQty,
              imageUrl: incoming.imageUrl.slice(0, 500),
              ownerId: user.uid,
              updatedAt: serverTimestamp(),
            });
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `carts/${user.uid}/items/${id}`);
        }
      }
    },
    [items, user]
  );

  const updateQuantity = useCallback(
    async (itemId: string, quantity: number) => {
      if (quantity < 1) {
        await removeItem(itemId);
        return;
      }
      const clamped = Math.min(99, quantity);
      setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity: clamped } : i)));
      if (user) {
        try {
          await updateDoc(doc(db, 'carts', user.uid, 'items', itemId), {
            quantity: clamped,
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `carts/${user.uid}/items/${itemId}`);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user]
  );

  const removeItem = useCallback(
    async (itemId: string) => {
      setItems((prev) => prev.filter((i) => i.id !== itemId));
      if (user) {
        try {
          await deleteDoc(doc(db, 'carts', user.uid, 'items', itemId));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, `carts/${user.uid}/items/${itemId}`);
        }
      }
    },
    [user]
  );

  const clearCart = useCallback(async () => {
    const toDelete = [...items];
    setItems([]);
    if (user) {
      for (const it of toDelete) {
        try {
          await deleteDoc(doc(db, 'carts', user.uid, 'items', it.id));
        } catch {
          // ignore
        }
      }
    }
  }, [items, user]);

  const totalCount = items.reduce((sum, it) => sum + it.quantity, 0);
  const subtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const shippingCost = subtotal === 0 || subtotal >= SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const totalAmount = subtotal + shippingCost;

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        shippingCost,
        totalAmount,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        toastMessage,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#1D3251] text-[#FCEED4] px-5 py-2.5 rounded-full shadow-lg text-sm font-medium border border-[#6E9BB9]/40"
        >
          {toastMessage}
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
