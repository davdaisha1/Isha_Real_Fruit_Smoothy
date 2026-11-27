'use client';

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function Newsletter() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setEmail('');
    showToast('Welcome to the Harvest Club! Use code ISHA15 for 15% off.');
  };

  return (
    <section className="section reveal">
      <div className="container">
        <div style={{
          background: 'var(--active-bg)',
          borderRadius: '32px',
          padding: 'clamp(32px, 5vw, 60px)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
          transition: 'background 0.4s ease'
        }}>
          <div>
            <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>VIP Harvest Club</span>
            <h2 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: 'clamp(28px, 3.6vw, 42px)', fontWeight: 800, margin: '6px 0' }}>Get 15% Off Your First Chilled Box</h2>
            <p style={{ fontSize: '14px', opacity: 0.85 }}>Use code <strong>ISHA15</strong> anytime at checkout for instant chilled discount.</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flex: 1, maxWidth: '460px', flexWrap: 'wrap' }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              style={{ flex: 1, minWidth: '210px', padding: '14px 20px', borderRadius: '999px', border: 'none', background: '#FFFFFF', fontSize: '14px', outline: 'none' }}
              required
            />
            <button
              type="submit"
              style={{ padding: '14px 26px', borderRadius: '999px', background: 'var(--plum)', color: '#FFFFFF', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
            >
              Unlock 15% Off
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
