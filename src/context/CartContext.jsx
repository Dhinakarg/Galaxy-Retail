/* eslint-disable react-refresh/only-export-components */
import { useState, useEffect, createContext } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();


export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const localData = localStorage.getItem("cart");
    return localData ? JSON.parse(localData) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const localData = localStorage.getItem("wishlist");
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => String(item.id) === String(product.id));

      if (exists) {
        return prev.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    const isAlreadyInCart = cart.some((item) => String(item.id) === String(product.id));
    if (isAlreadyInCart) {
      toast.success(`Quantity updated for ${product.title}`);
    } else {
      toast.success(`${product.title} added to cart!`);
    }
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => String(item.id) !== String(id)));
    toast.info("Item removed from cart");
  };

  const updateQuantity = (id, qty) => {
    if (qty < 1) {
      removeFromCart(id);
    } else {
      setCart(prev => prev.map(item =>
        String(item.id) === String(id) ? { ...item, quantity: qty } : item
      ));
    }
  };

  const addToWishlist = (product) => {
    const isExist = wishlist.some(item => String(item.id) === String(product.id));
    if (isExist) {
        removeFromWishlist(product.id);
    } else {
        setWishlist([...wishlist, product]);
        toast.success(`${product.title} added to wishlist!`);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist(prev => prev.filter(item => String(item.id) !== String(id)));
    toast.info("Item removed from wishlist");
  };

  const [directPurchaseProduct, setDirectPurchaseProduct] = useState(null);

  const buyNow = (product) => {
    setDirectPurchaseProduct({ ...product, quantity: 1 });
  };

  const clearCart = () => {
    setCart([]);
    toast.warn("Cart cleared");
  };

  return (
    <CartContext.Provider value={{
      cart,
      wishlist,
      directPurchaseProduct,
      buyNow,
      setDirectPurchaseProduct,
      addToCart,
      removeFromCart,
      updateQuantity,
      addToWishlist,
      removeFromWishlist,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};


