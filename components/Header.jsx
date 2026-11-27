'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const {
    flavours,
    activeFlavourIdx,
    switchFlavour,
    cartCount,
    setIsCartOpen,
    setIsAuthOpen,
    currentUser
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`} style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 80,
        padding: '14px clamp(16px, 3.5vw, 48px)',
        transition: 'all 0.35s ease'
      }}>
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          padding: '8px 16px',
          borderRadius: '999px',
          background: isScrolled ? 'rgba(255, 253, 251, 0.94)' : 'rgba(255, 255, 255, 0.16)',
          backdropFilter: 'blur(14px)',
          border: isScrolled ? '1px solid rgba(42, 30, 54, 0.1)' : '1px solid rgba(255, 255, 255, 0.32)',
          boxShadow: isScrolled ? '0 12px 32px rgba(42, 30, 54, 0.08)' : 'none'
        }}>
          {/* Logo */}
          <Link href="/" style={{
            fontFamily: "'Baloo 2', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(28px, 2.6vw, 38px)',
            color: isScrolled ? 'var(--plum)' : '#FFFFFF',
            lineHeight: 1,
            textShadow: isScrolled ? 'none' : '0 2px 10px rgba(42,30,54,0.2)'
          }}>
            Isha
          </Link>

          {/* Navigation & Flavour Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px',
              borderRadius: '999px',
              background: isScrolled ? 'rgba(42, 30, 54, 0.05)' : 'rgba(255, 255, 255, 0.14)'
            }}>
              {flavours.map((flv, idx) => {
                const isActive = idx === activeFlavourIdx;
                return (
                  <button
                    key={flv.key}
                    type="button"
                    onClick={() => switchFlavour(idx)}
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      padding: '6px 14px',
                      borderRadius: '999px',
                      color: isActive ? (isScrolled ? '#FFFFFF' : 'var(--plum)') : (isScrolled ? 'var(--plum-soft)' : '#FFFFFF'),
                      background: isActive ? (isScrolled ? 'var(--plum)' : '#FFFFFF') : 'transparent',
                      boxShadow: isActive ? '0 4px 12px rgba(42, 30, 54, 0.12)' : 'none',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    {flv.key}
                  </button>
                );
              })}
            </div>

            <div style={{
              width: '1px',
              height: '20px',
              background: isScrolled ? 'rgba(42, 30, 54, 0.12)' : 'rgba(255, 255, 255, 0.3)',
              margin: '0 4px'
            }} />

            <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <a href="#shop" style={{ fontSize: '13px', fontWeight: 600, color: isScrolled ? 'var(--plum)' : '#FFF', padding: '6px 12px' }}>Shop</a>
              <a href="#lab" style={{ fontSize: '13px', fontWeight: 600, color: isScrolled ? 'var(--plum)' : '#FFF', padding: '6px 12px' }}>Fresh Lab</a>
              <a href="#story" style={{ fontSize: '13px', fontWeight: 600, color: isScrolled ? 'var(--plum)' : '#FFF', padding: '6px 12px' }}>Our Story</a>
              <a href="#reviews" style={{ fontSize: '13px', fontWeight: 600, color: isScrolled ? 'var(--plum)' : '#FFF', padding: '6px 12px' }}>Reviews</a>
            </nav>
          </div>

          {/* Actions & Admin Link */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 600,
                color: isScrolled ? 'var(--plum)' : '#FFF',
                padding: '8px 14px',
                borderRadius: '999px',
                background: isScrolled ? 'rgba(42,30,54,0.06)' : 'rgba(255,255,255,0.18)',
                border: isScrolled ? '1px solid rgba(42,30,54,0.1)' : '1px solid rgba(255,255,255,0.32)'
              }}
            >
              <span>🛍️</span>
              <span>Cart</span>
              <span style={{
                background: isScrolled ? 'var(--plum)' : '#FFFFFF',
                color: isScrolled ? '#FFFFFF' : 'var(--plum)',
                padding: '1px 7px',
                borderRadius: '999px',
                fontSize: '11px',
                fontWeight: 700
              }}>
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsAuthOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 600,
                color: isScrolled ? 'var(--plum)' : '#FFF',
                padding: '8px 14px',
                borderRadius: '999px',
                background: isScrolled ? 'rgba(42,30,54,0.06)' : 'rgba(255,255,255,0.18)',
                border: isScrolled ? '1px solid rgba(42,30,54,0.1)' : '1px solid rgba(255,255,255,0.32)'
              }}
            >
              <span>👤</span>
              <span>{currentUser ? currentUser.name.split(' ')[0] : 'Register'}</span>
            </button>

            {/* Admin Panel Direct Link */}
            <Link
              href="/admin"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '13px',
                fontWeight: 700,
                color: '#FFFFFF',
                padding: '8px 14px',
                borderRadius: '999px',
                background: '#2A1E36',
                border: '1px solid rgba(255,255,255,0.4)',
                boxShadow: '0 4px 14px rgba(42,30,54,0.2)'
              }}
            >
              <span>⚡</span>
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
