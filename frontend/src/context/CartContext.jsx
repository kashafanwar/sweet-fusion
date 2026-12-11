import { useCallback, useEffect, useMemo, useState } from "react";
import { calculateDeliveryFee } from "../utils/formatPrice";
import { CartContext } from "./cartContextInstance";

const CART_STORAGE_KEY = "sweet_fusion_cart";
const ORDER_STORAGE_KEY = "sweet_fusion_last_order";

const readStoredCart = () => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const readStoredOrder = () => {
  try {
    const raw = localStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(readStoredCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState(readStoredOrder);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      return undefined;
    }
  }, [items]);

  const addToCart = useCallback((product, quantity = 1, selectedVariant = null) => {
    const safeQuantity = Math.max(Number(quantity) || 1, 1);
    const variantObj =
      selectedVariant ||
      (Array.isArray(product.variants) && product.variants.length > 0
        ? product.variants[0]
        : { label: "Standard", priceModifier: 0 });

    const variantLabel = variantObj.label || "Standard";
    const unitPrice = Number(product.price) + (Number(variantObj.priceModifier) || 0);
    const key = `${product.productId}-${variantLabel}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + safeQuantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.productId,
          slug: product.slug,
          name: product.name,
          image: product.image,
          category: product.category,
          variant: variantLabel,
          price: unitPrice,
          quantity: safeQuantity,
        },
      ];
    });

    setIsDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((key, nextQuantity) => {
    const qty = Number(nextQuantity);
    if (qty <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: qty } : item))
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const saveOrderConfirmation = useCallback((order) => {
    setLastOrder(order);
    try {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      return undefined;
    }
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const deliveryFee = useMemo(() => calculateDeliveryFee(subtotal), [subtotal]);
  const total = useMemo(() => subtotal + deliveryFee, [subtotal, deliveryFee]);

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      deliveryFee,
      total,
      isDrawerOpen,
      lastOrder,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      toggleDrawer: () => setIsDrawerOpen((prev) => !prev),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      saveOrderConfirmation,
    }),
    [
      items,
      totalItems,
      subtotal,
      deliveryFee,
      total,
      isDrawerOpen,
      lastOrder,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      saveOrderConfirmation,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
