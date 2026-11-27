'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEFAULT_FLAVOURS, DEFAULT_PRODUCTS, DEFAULT_REVIEWS } from '../lib/constants';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [flavours, setFlavours] = useState(DEFAULT_FLAVOURS);
  const [activeFlavourIdx, setActiveFlavourIdx] = useState(0);
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [cart, setCart] = useState([]);
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [authToken, setAuthToken] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastShown, setIsToastShown] = useState(false);

  // Load from localStorage on client boot
  useEffect(() => {
    try {
      const storedFlavours = localStorage.getItem('isha_next_flavours');
      if (storedFlavours) {
        const parsed = JSON.parse(storedFlavours);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const validated = parsed.filter((f) => f && f.key && f.bg);
          if (validated.length > 0) {
            setFlavours(validated);
          } else {
            setFlavours(DEFAULT_FLAVOURS);
          }
        }
      }

      const storedCart = localStorage.getItem('isha_next_cart');
      if (storedCart) setCart(JSON.parse(storedCart));

      const storedUser = localStorage.getItem('isha_next_user');
      if (storedUser) setCurrentUser(JSON.parse(storedUser));

      const storedToken = localStorage.getItem('isha_next_token');
      if (storedToken) setAuthToken(storedToken);
    } catch (_e) { }
  }, []);

  const updateFlavours = (newFlavours) => {
    const safeFlavours = Array.isArray(newFlavours) && newFlavours.length > 0 ? newFlavours : DEFAULT_FLAVOURS;
    setFlavours(safeFlavours);
    try {
      localStorage.setItem('isha_next_flavours', JSON.stringify(safeFlavours));
    } catch (_e) { }
    showToast('Hero banners and flavours updated!');
  };

  // Update theme background variable dynamically
  useEffect(() => {
    const currentFlv = flavours[activeFlavourIdx] || flavours[0] || DEFAULT_FLAVOURS[0];
    if (typeof document !== 'undefined' && currentFlv?.bg) {
      document.documentElement.style.setProperty('--active-bg', currentFlv.bg);
    }
  }, [activeFlavourIdx, flavours]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setIsToastShown(true);
    setTimeout(() => setIsToastShown(false), 2800);
  };

  const switchFlavour = (idx) => {
    const target = ((idx % flavours.length) + flavours.length) % flavours.length;
    setActiveFlavourIdx(target);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      let next;
      if (existing) {
        next = prev.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        next = [...prev, { ...product, qty: 1 }];
      }
      localStorage.setItem('isha_next_cart', JSON.stringify(next));
      return next;
    });
    showToast(`Added ${product.name} to chilled box!`);
  };

  const stepCart = (idx, delta) => {
    setCart((prev) => {
      const copy = [...prev];
      if (!copy[idx]) return prev;
      copy[idx].qty += delta;
      if (copy[idx].qty <= 0) copy.splice(idx, 1);
      localStorage.setItem('isha_next_cart', JSON.stringify(copy));
      return copy;
    });
  };

  const applyPromo = (code) => {
    const trimmed = (code || '').trim().toUpperCase();
    if (trimmed === 'ISHA15' || trimmed === 'BLENDY15') {
      setAppliedPromo({ code: trimmed, discountPercent: 15 });
      showToast(`${trimmed} applied! 15% discount unlocked.`);
      return true;
    }
    setAppliedPromo(null);
    showToast('Invalid promo code. Try ISHA15');
    return false;
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
    localStorage.removeItem('isha_next_cart');
  };

  const loginUser = (user, token) => {
    setCurrentUser(user);
    setAuthToken(token);
    localStorage.setItem('isha_next_user', JSON.stringify(user));
    localStorage.setItem('isha_next_token', token);
    showToast(`Welcome back, ${user.name}!`);
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setAuthToken('');
    localStorage.removeItem('isha_next_user');
    localStorage.removeItem('isha_next_token');
    showToast('Signed out of Isha.');
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartDiscount = appliedPromo ? Math.round(cartSubtotal * (appliedPromo.discountPercent / 100)) : 0;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        flavours,
        setFlavours,
        updateFlavours,
        activeFlavourIdx,
        switchFlavour,
        activeFlavour: flavours[activeFlavourIdx] || flavours[0],
        products,
        setProducts,
        reviews,
        setReviews,
        cart,
        addToCart,
        stepCart,
        clearCart,
        applyPromo,
        appliedPromo,
        cartSubtotal,
        cartDiscount,
        cartTotal,
        cartCount,
        currentUser,
        loginUser,
        logoutUser,
        quickViewProduct,
        setQuickViewProduct,
        isCartOpen,
        setIsCartOpen,
        isAuthOpen,
        setIsAuthOpen,
        showToast,
        toastMessage,
        isToastShown
      }}
    >
      {children}
      <div className={`toast-box ${isToastShown ? 'is-shown' : ''}`}>
        {toastMessage}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
}
