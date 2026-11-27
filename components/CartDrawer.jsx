'use client';

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { SHEETS, BOXES } from '../lib/constants';

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    stepCart,
    clearCart,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    applyPromo,
    appliedPromo,
    showToast,
    currentUser
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (!cart.length) {
      showToast('Add at least one smoothie first!');
      return;
    }
    const orderNumber = 'ISHA-' + Math.floor(1000 + Math.random() * 9000);
    clearCart();
    setIsCartOpen(false);
    showToast(`Order #${orderNumber} placed! Method: ${paymentMethod}. Chilling your box now.`);
  };

  const deliveryProgress = Math.min(100, (cartSubtotal / 499) * 100);

  return (
    <>
      <div
        onClick={() => setIsCartOpen(false)}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(42, 30, 54, 0.48)',
          backdropFilter: 'blur(4px)',
          zIndex: 110
        }}
      />
      <aside style={{
        position: 'fixed',
        top: 0, right: 0, bottom: 0,
        width: 'min(440px, 100vw)',
        background: '#FFFFFF',
        zIndex: 120,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-20px 0 60px rgba(42, 30, 54, 0.18)'
      }}>
        <div style={{ padding: '22px 24px', borderBottom: '1px solid var(--border-soft)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '24px', fontWeight: 800 }}>Your Chilled Box</div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--cream-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div style={{ padding: '12px 24px', background: 'var(--cream-alt)', fontSize: '12px', fontWeight: 600 }}>
          <div>{cartSubtotal >= 499 ? '🎉 You unlocked FREE chilled delivery!' : `Add ₹${499 - cartSubtotal} more for FREE chilled delivery!`}</div>
          <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(42, 30, 54, 0.1)', marginTop: '8px', overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'var(--plum)', width: `${deliveryProgress}%`, transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* Cart Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {!cart.length ? (
            <div style={{ textAlign: 'center', padding: '48px 12px', color: 'var(--plum-soft)' }}>
              Your chilled box is empty.<br />Pick a smoothie to get started!
            </div>
          ) : (
            cart.map((item, idx) => {
              const sk = item.flavour || 'Berry';
              const [bx, by, bw, bh] = BOXES[sk]?.[0] || BOXES.Berry[0];
              const s = 32 / bw;

              return (
                <div key={item._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px', borderRadius: '16px', background: 'var(--cream-alt)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '32px',
                      height: `${bh * s}px`,
                      backgroundImage: `url("${SHEETS[sk] || SHEETS.Berry}")`,
                      backgroundSize: `${2048 * s}px ${2048 * s}px`,
                      backgroundPosition: `${-bx * s}px ${-by * s}px`,
                      backgroundRepeat: 'no-repeat'
                    }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--plum-soft)' }}>₹{item.price} each</div>
                    </div>
                  </div>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#FFFFFF', padding: '4px 10px', borderRadius: '999px', border: '1px solid var(--border-soft)', fontWeight: 700, fontSize: '13px' }}>
                    <button type="button" onClick={() => stepCart(idx, -1)} style={{ cursor: 'pointer' }}>−</button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => stepCart(idx, 1)} style={{ cursor: 'pointer' }}>+</button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer & Checkout */}
        <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border-soft)', background: '#FFFFFF' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Promo code (ISHA15)"
              style={{ flex: 1, padding: '10px 14px', borderRadius: '999px', border: '1px solid var(--border-soft)', fontSize: '13px', outline: 'none' }}
            />
            <button
              type="button"
              onClick={() => applyPromo(promoInput)}
              style={{ padding: '10px 16px', borderRadius: '999px', background: 'var(--cream-alt)', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}
            >
              Apply
            </button>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '999px', border: '1px solid var(--border-soft)', fontSize: '13px', background: 'var(--cream-alt)', fontWeight: 600 }}
            >
              <option value="UPI">Pay via UPI (Instant GPay / PhonePe)</option>
              <option value="Card">Credit / Debit Card</option>
              <option value="COD">Cash on Delivery (Pending Settlement)</option>
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--plum-soft)', marginBottom: '6px' }}>
            <span>Discount</span>
            <span>−₹{cartDiscount}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 800, marginBottom: '14px' }}>
            <span>Total</span>
            <span>₹{cartTotal}</span>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            style={{
              width: '100%',
              padding: '14px 20px',
              borderRadius: '999px',
              background: 'var(--plum)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            Complete Chilled Order →
          </button>
        </div>
      </aside>
    </>
  );
}
