'use client';

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { SHEETS, BOXES } from '../lib/constants';

export default function ShopSection() {
  const { products, activeFlavour, addToCart, setQuickViewProduct } = useStore();
  const [filter, setFilter] = useState('all');

  const filteredProducts = products.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'active') return p.flavour.toLowerCase() === activeFlavour.key.toLowerCase();
    return p.category === filter;
  });

  return (
    <section className="section reveal" id="shop">
      <div className="container">
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '20px',
          marginBottom: '40px'
        }}>
          <div>
            <span className="eyebrow">Small-Batch Harvest</span>
            <h2 className="section-title">Freshly Bottled Smoothies</h2>
            <p className="section-sub">
              Every 250 ml glass bottle packs over 280g of orchard-picked fruit—never heat pasteurised, never diluted.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['all', 'single', 'pack', 'active'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: 600,
                  border: '1px solid var(--border-soft)',
                  background: filter === f ? 'var(--plum)' : '#FFFFFF',
                  color: filter === f ? '#FFFFFF' : 'var(--plum)',
                  cursor: 'pointer'
                }}
              >
                {f === 'all' && 'All Smoothies'}
                {f === 'single' && 'Single 250ml'}
                {f === 'pack' && 'Value Boxes'}
                {f === 'active' && 'Active Flavour'}
              </button>
            ))}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '28px'
        }}>
          {filteredProducts.map((p) => {
            const sk = p.flavour || 'Berry';
            const [bx, by, bw, bh] = BOXES[sk]?.[0] || BOXES.Berry[0];
            const s = 118 / bw;
            const isMatch = p.flavour === activeFlavour.key && p.category === 'single';

            return (
              <article
                key={p._id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '28px',
                  padding: '22px',
                  border: isMatch ? '2px solid var(--plum)' : '1px solid var(--border-soft)',
                  boxShadow: 'var(--shadow-card)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div
                    onClick={() => setQuickViewProduct(p)}
                    style={{
                      height: '235px',
                      borderRadius: '20px',
                      background: p.bg || '#C2B0DC',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      marginBottom: '18px'
                    }}
                  >
                    <span style={{
                      position: 'absolute',
                      top: '12px', left: '12px',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '4px 12px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.92)',
                      color: 'var(--plum)'
                    }}>
                      {p.badge}
                    </span>

                    {/* Bottle Sprite */}
                    <div style={{
                      width: '118px',
                      height: `${bh * s}px`,
                      backgroundImage: `url("${SHEETS[sk] || SHEETS.Berry}")`,
                      backgroundSize: `${2048 * s}px ${2048 * s}px`,
                      backgroundPosition: `${-bx * s}px ${-by * s}px`,
                      backgroundRepeat: 'no-repeat',
                      filter: 'drop-shadow(0 14px 20px rgba(42,30,54,0.18))'
                    }} />

                    <span style={{
                      position: 'absolute',
                      bottom: '12px', right: '12px',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '5px 12px',
                      borderRadius: '999px',
                      background: 'rgba(42, 30, 54, 0.85)',
                      color: '#FFFFFF'
                    }}>
                      Quick Nutrition
                    </span>
                  </div>

                  <h3 style={{
                    fontFamily: "'Baloo 2', sans-serif",
                    fontSize: '24px',
                    fontWeight: 800,
                    marginBottom: '6px'
                  }}>
                    {p.name}
                  </h3>
                  <p style={{
                    fontSize: '13px',
                    color: 'var(--plum-soft)',
                    lineHeight: 1.55,
                    marginBottom: '16px'
                  }}>
                    {p.description}
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border-soft)'
                }}>
                  <span style={{ fontSize: '20px', fontWeight: 700 }}>₹{p.price}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(p)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: '999px',
                      background: 'var(--plum)',
                      color: '#FFFFFF',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    + Add to Box
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
