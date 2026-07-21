import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch (err) {
      console.error("Cart load error", err);
      return [];
    }
  });

  /* ========================= Add to Cart ========================= */
  const addToCart = (product) => {
    if (!product || !product.id) {
      console.warn(" Invalid product", product);
      return;
    }

    // console.log("✅ ADDING TO CART:", product.id, product.name);

    setCartItems((prev) => {
      // String comparison for safety
      const productId = String(product.id);

      const existingIndex = prev.findIndex(
        (item) => String(item.id) === productId
      );

      if (existingIndex !== -1) {
        // Update existing item quantity
        // console.log("🔄 Updating quantity for:", productId);
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      // Add new item
      // console.log("🆕 Adding new item:", productId);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  /* ========================= Remove from Cart ========================= */
  const removeFromCart = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => String(item.id) !== String(id))
    );
  };

  /* ========================= Update Quantity ========================= */
  const updateQty = (id, qty) => {
    const newQty = parseInt(qty);
    if (newQty < 1) return;

    setCartItems((prev) =>
      prev.map((item) =>
        String(item.id) === String(id)
          ? { ...item, qty: newQty }
          : item
      )
    );
  };

  /* ========================= Clear Cart ========================= */
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cart");
  };

  /* ========================= Derived Values ========================= */
  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.qty * (parseFloat(item.price) || 0),
    0
  );

  /* ========================= Persist to localStorage ========================= */
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cartItems));
      // console.log(" Cart saved:", cartItems.length, "unique items");
    } catch (err) {
      //  console.error("Failed to save cart", err);
    }
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
};