'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { flavours, switchFlavour, setIsAuthOpen } = useStore();

  return (
    <footer style={{
      background: 'var(--plum)',
      color: '#FFFFFF',
      padding: '64px clamp(18px, 4vw, 52px) 32px',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '36px',
        paddingBottom: '40px',
        borderBottom: '1px solid rgba(255,255,255,0.12)'
      }}>
        <div>
          <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '36px', fontWeight: 800, marginBottom: '10px' }}>Isha</div>
          <p style={{ fontSize: '14px', opacity: 0.78, lineHeight: 1.65, maxWidth: '360px' }}>
            Real fruit smoothies cold-pressed every morning. Zero concentrates, zero added sugar, 100% pure orchard joy.
          </p>
        </div>

        <div>
          <div style={{ fontWeight: 700, marginBottom: '12px' }}>Flavours</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', opacity: 0.82 }}>
            {flavours.map((flv, idx) => (
              <a
                key={flv.key}
                href="#hero-stage"
                onClick={() => switchFlavour(idx)}
                style={{ color: '#FFFFFF', textDecoration: 'none' }}
              >
                {flv.title || flv.key}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, marginBottom: '12px' }}>Store &amp; Portals</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', opacity: 0.82 }}>
            <a href="#shop" style={{ color: '#FFFFFF', textDecoration: 'none' }}>Shop Bundles</a>
            <a href="#lab" style={{ color: '#FFFFFF', textDecoration: 'none' }}>Nutrition Lab</a>
            <button
              type="button"
              onClick={() => setIsAuthOpen(true)}
              style={{ textAlign: 'left', color: '#FFFFFF', opacity: 0.82, cursor: 'pointer' }}
            >
              Member Sign In / Register
            </button>
            <Link
              href="/admin"
              style={{ color: '#F2AFC0', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <span>⚡</span><span>Store Admin Management</span>
            </Link>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '24px auto 0',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '12px',
        fontSize: '12px',
        opacity: 0.72
      }}>
        <span>© 2026 Isha Real Fruit Smoothies. Built with Next.js &amp; React.</span>
        <span>Cold-Pressed Daily • Recyclable UV Glass</span>
      </div>
    </footer>
  );
}
