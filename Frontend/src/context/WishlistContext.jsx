
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const WishlistContext = createContext(null);

const STORAGE_KEY = "ithape-wishlist";

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const old = localStorage.getItem("ithape_wishlist");
      const previous = localStorage.getItem("wishlist");

      const data = saved || old || previous;
      const parsed = data ? JSON.parse(data) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Wishlist loading error:", error);
      return [];
    }
  });

  // Save wishlist whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(wishlist)
      );

      console.log("Wishlist saved:", wishlist);
    } catch (error) {
      console.error("Wishlist saving error:", error);
    }
  }, [wishlist]);

  // Add product
  const addToWishlist = (product) => {
    if (!product?.id) {
      console.error("Invalid product:", product);
      return;
    }

    setWishlist((prev) => {
      const exists = prev.some(
        (item) => String(item.id) === String(product.id)
      );

      if (exists) return prev;

      return [...prev, product];
    });
  };

  // Remove product
  const removeFromWishlist = (productId) => {
    setWishlist((prev) =>
      prev.filter(
        (item) => String(item.id) !== String(productId)
      )
    );
  };

  // Check product
  const isInWishlist = (productId) => {
    return wishlist.some(
      (item) => String(item.id) === String(productId)
    );
  };

  // Toggle product
  const toggleWishlist = (product) => {
    if (!product?.id) {
      console.error("Cannot add product without ID:", product);
      return;
    }

    console.log("Toggle wishlist product:", product);

    setWishlist((prev) => {
      const exists = prev.some(
        (item) => String(item.id) === String(product.id)
      );

      const updated = exists
        ? prev.filter(
            (item) => String(item.id) !== String(product.id)
          )
        : [...prev, product];

      console.log("Updated wishlist:", updated);

      return updated;
    });
  };

  // Clear wishlist
  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
};

export default WishlistContext;
