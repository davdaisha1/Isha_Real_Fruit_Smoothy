'use client';

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function AuthModal() {
  const { isAuthOpen, setIsAuthOpen, loginUser, showToast, switchFlavour, flavours } = useStore();
  const [mode, setMode] = useState('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [chosenFav, setChosenFav] = useState('Berry');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  if (!isAuthOpen) return null;

  const handleSignup = (e) => {
    e.preventDefault();
    if (!name || !email.includes('@') || password.length < 6) {
      setError('Please provide valid details & 6+ char password.');
      return;
    }
    setError('');
    loginUser({ name, email, favouriteFlavour: chosenFav }, 'dummy_token_' + Date.now());
    setIsAuthOpen(false);
    const flvIdx = flavours.findIndex((f) => f.key === chosenFav);
    if (flvIdx >= 0) switchFlavour(flvIdx);
  };

  const handleSignin = (e) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setError('Invalid credentials.');
      return;
    }
    setError('');
    loginUser({ name: email.split('@')[0], email }, 'dummy_token_' + Date.now());
    setIsAuthOpen(false);
  };

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) setIsAuthOpen(false); }}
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '26px', fontWeight: 800 }}>Isha Harvest Club</span>
          <button
            type="button"
            onClick={() => setIsAuthOpen(false)}
            style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--cream-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>
        <p style={{ fontSize: '13px', color: 'var(--plum-soft)' }}>Join for member-only drops, saved boxes, and instant rewards.</p>

        {/* Tab switch */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', background: 'var(--cream-alt)', padding: '5px', borderRadius: '999px', margin: '18px 0' }}>
          <button
            type="button"
            onClick={() => setMode('signup')}
            style={{ padding: '9px', borderRadius: '999px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', background: mode === 'signup' ? '#FFFFFF' : 'transparent', color: 'var(--plum)' }}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => setMode('signin')}
            style={{ padding: '9px', borderRadius: '999px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', background: mode === 'signin' ? '#FFFFFF' : 'transparent', color: 'var(--plum)' }}
          >
            Sign In
          </button>
        </div>

        {mode === 'signup' ? (
          <form onSubmit={handleSignup}>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Patel"
                style={{ width: '100%', padding: '11px 14px', borderRadius: '14px', border: '1px solid var(--border-soft)', background: 'var(--cream-alt)', outline: 'none' }}
                required
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@example.com"
                style={{ width: '100%', padding: '11px 14px', borderRadius: '14px', border: '1px solid var(--border-soft)', background: 'var(--cream-alt)', outline: 'none' }}
                required
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Password</label>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-soft)', borderRadius: '14px', padding: '0 14px', background: 'var(--cream-alt)' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{ width: '100%', border: 'none', background: 'transparent', padding: '11px 0', outline: 'none' }}
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ fontSize: '11px', fontWeight: 700, color: 'var(--plum-soft)', cursor: 'pointer' }}>
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Favourite Flavour</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {flavours.map((flv) => (
                  <button
                    key={flv.key}
                    type="button"
                    onClick={() => setChosenFav(flv.key)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: 700,
                      background: flv.bg,
                      border: chosenFav === flv.key ? '2px solid var(--plum)' : '2px solid transparent',
                      cursor: 'pointer'
                    }}
                  >
                    {flv.key}
                  </button>
                ))}
              </div>
            </div>

            {error && <div style={{ color: '#B93855', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>{error}</div>}

            <button
              type="submit"
              style={{ width: '100%', padding: '14px 20px', borderRadius: '999px', background: 'var(--plum)', color: '#FFFFFF', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}
            >
              Create Isha Account →
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignin}>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@example.com"
                style={{ width: '100%', padding: '11px 14px', borderRadius: '14px', border: '1px solid var(--border-soft)', background: 'var(--cream-alt)', outline: 'none' }}
                required
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Password</label>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-soft)', borderRadius: '14px', padding: '0 14px', background: 'var(--cream-alt)' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{ width: '100%', border: 'none', background: 'transparent', padding: '11px 0', outline: 'none' }}
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ fontSize: '11px', fontWeight: 700, color: 'var(--plum-soft)', cursor: 'pointer' }}>
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && <div style={{ color: '#B93855', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>{error}</div>}

            <button
              type="submit"
              style={{ width: '100%', padding: '14px 20px', borderRadius: '999px', background: 'var(--plum)', color: '#FFFFFF', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}
            >
              Sign In to Isha →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
