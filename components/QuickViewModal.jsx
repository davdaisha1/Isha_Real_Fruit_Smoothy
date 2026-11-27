'use client';

import React from 'react';
import { useStore } from '../context/StoreContext';
import { SHEETS, BOXES } from '../lib/constants';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, flavours } = useStore();

  if (!quickViewProduct) return null;

  const sk = quickViewProduct.flavour || 'Berry';
  const flv = flavours.find((f) => f.key === sk) || flavours[0];
  const [bx, by, bw, bh] = BOXES[sk]?.[0] || BOXES.Berry[0];
  const s = 120 / bw;

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) setQuickViewProduct(null); }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(42, 30, 54, 0.52)',
        backdropFilter: 'blur(6px)',
        zIndex: 130,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px'
      }}
    >
      <div style={{
        width: 'min(460px, 100%)',
        maxHeight: '92vh',
        overflowY: 'auto',
        background: '#FFFFFF',
        borderRadius: '28px',
        padding: '28px',
        boxShadow: 'var(--shadow-float)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <span style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '26px', fontWeight: 800 }}>{quickViewProduct.name}</span>
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--cream-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        <div style={{ background: quickViewProduct.bg || '#C2B0DC', borderRadius: '20px', padding: '20px', display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <div style={{
            width: '120px',
            height: `${bh * s}px`,
            backgroundImage: `url("${SHEETS[sk] || SHEETS.Berry}")`,
            backgroundSize: `${2048 * s}px ${2048 * s}px`,
            backgroundPosition: `${-bx * s}px ${-by * s}px`,
            backgroundRepeat: 'no-repeat',
            filter: 'drop-shadow(0 16px 24px rgba(42,30,54,0.2))'
          }} />
        </div>

        <p style={{ fontSize: '14px', color: 'var(--plum-soft)', lineHeight: 1.6, marginBottom: '16px' }}>{quickViewProduct.description}</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '18px' }}>
          {(flv.stats || []).map(([v, l]) => (
            <div key={l} style={{ background: 'var(--cream-alt)', padding: '12px', borderRadius: '14px', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800 }}>{v}</div>
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--plum-soft)' }}>{l}</div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            addToCart(quickViewProduct);
            setQuickViewProduct(null);
          }}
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
          Add to Chilled Box — ₹{quickViewProduct.price}
        </button>
      </div>
    </div>
  );
}
