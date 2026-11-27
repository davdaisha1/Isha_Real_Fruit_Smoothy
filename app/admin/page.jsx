'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '../../context/StoreContext';
import { DEFAULT_FLAVOURS, FRUIT_PRESETS } from '../../lib/constants';

const PRESET_COLORS = [
  '#C2B0DC', // Berry Purple
  '#B4D58A', // Kiwi Green
  '#F3DA8A', // Banana Yellow
  '#F2AFC0', // Strawberry Pink
  '#FFB347', // Mango Orange
  '#C93B4E', // Cherry Crimson
  '#E28C8C', // Guava Rose
  '#FF944D', // Citrus Orange
  '#F8A978', // Peach Velvet
  '#F27878'  // Watermelon Red
];

export default function AdminPage() {
  const {
    products,
    setProducts,
    reviews,
    setReviews,
    flavours,
    updateFlavours,
    showToast
  } = useStore();

  // Authentication State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [loginEmail, setLoginEmail] = useState('admin@isha.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active navigation tab
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // Orders State
  const [orders, setOrders] = useState([
    { id: 'ORD-1082', customer: 'Aarav Patel', email: 'aarav@example.com', items: '2x Wild Forest Berry', total: '₹298', payment: 'UPI', status: 'delivered', time: '12 mins ago' },
    { id: 'ORD-1083', customer: 'Sneha Rao', email: 'sneha@example.com', items: '1x 4-Flavour Tasting Box', total: '₹549', payment: 'Credit Card', status: 'processing', time: '38 mins ago' },
    { id: 'ORD-1084', customer: 'Rohan Mehta', email: 'rohan@example.com', items: '3x Orchard Kiwi Splash', total: '₹447', payment: 'COD', status: 'pending', time: '1 hr ago' },
    { id: 'ORD-1085', customer: 'Pooja Joshi', email: 'pooja@example.com', items: '1x Sunburst Strawberry (250ml)', total: '₹149', payment: 'UPI', status: 'delivered', time: '2 hrs ago' }
  ]);

  // Promo Codes
  const [offers, setOffers] = useState([
    { code: 'ISHA15', title: 'First Order Welcome Voucher', discount: '15% Off', uses: 142, status: 'Active' },
    { code: 'FREESHIP', title: 'Free Chilled Delivery Over ₹499', discount: 'Free Express', uses: 98, status: 'Active' }
  ]);

  // Add Product Modal States
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdFlavour, setNewProdFlavour] = useState('Berry');
  const [newProdCat, setNewProdCat] = useState('single');
  const [newProdPrice, setNewProdPrice] = useState(149);
  const [newProdStock, setNewProdStock] = useState(50);
  const [newProdBadge, setNewProdBadge] = useState('Fresh Drop');
  const [newProdNotes, setNewProdNotes] = useState('');

  // Hero Banners Studio Modal States
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingBannerIdx, setEditingBannerIdx] = useState(null);
  const [bannerKey, setBannerKey] = useState('');
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerDesc, setBannerDesc] = useState('');
  const [bannerBg, setBannerBg] = useState('#FFB347');
  const [bannerBaseFlavour, setBannerBaseFlavour] = useState('Mango');
  const [bannerCustomSheet, setBannerCustomSheet] = useState('');
  const [bannerCustomFruitSlice, setBannerCustomFruitSlice] = useState('');
  const [bannerMacroAntioxidants, setBannerMacroAntioxidants] = useState(90);
  const [bannerMacroVitC, setBannerMacroVitC] = useState(85);
  const [bannerMacroFibre, setBannerMacroFibre] = useState(80);

  // Check login on client mount
  useEffect(() => {
    try {
      const isAuth = localStorage.getItem('isha_admin_auth');
      if (isAuth === 'true') {
        setIsAdminLoggedIn(true);
      }
    } catch (_e) {}
    setAuthChecking(false);
  }, []);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    const cleanEmail = loginEmail.trim().toLowerCase();
    const cleanPass = loginPassword.trim();

    if ((cleanEmail === 'admin@isha.com' || cleanEmail === 'admin') && (cleanPass === 'admin' || cleanPass === 'admin123' || cleanPass === 'isha2026')) {
      setIsAdminLoggedIn(true);
      try {
        localStorage.setItem('isha_admin_auth', 'true');
      } catch (_e) {}
      showToast('Welcome back to Isha Executive Console!');
    } else {
      setLoginError('Invalid credentials! Default: admin@isha.com / admin123');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    try {
      localStorage.removeItem('isha_admin_auth');
    } catch (_e) {}
    showToast('Admin session securely terminated.');
  };

  const toggleOrderStatus = (idx) => {
    const cycle = ['pending', 'processing', 'delivered'];
    setOrders((prev) => {
      const copy = [...prev];
      const nextIdx = (cycle.indexOf(copy[idx].status) + 1) % cycle.length;
      copy[idx] = { ...copy[idx], status: cycle[nextIdx] };
      return copy;
    });
    showToast(`Order status updated to ${orders[idx].status.toUpperCase()}`);
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p._id !== id));
    showToast('Product removed from store catalog.');
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const newP = {
      _id: 'p-' + Date.now(),
      name: newProdName,
      flavour: newProdFlavour,
      category: newProdCat,
      price: Number(newProdPrice),
      stock: Number(newProdStock),
      badge: newProdBadge,
      description: newProdNotes,
      bg: newProdFlavour === 'Kiwi' ? '#B4D58A' : newProdFlavour === 'Banana' ? '#F3DA8A' : newProdFlavour === 'Strawberry' ? '#F2AFC0' : '#C2B0DC'
    };
    setProducts([newP, ...products]);
    setIsAddProductOpen(false);
    setNewProdName('');
    setNewProdNotes('');
    showToast('New smoothie created and added to live store!');
  };

  // Open Banner Modal for Adding or Editing
  const openBannerModal = (idx = null) => {
    if (idx !== null && flavours[idx]) {
      const b = flavours[idx];
      setEditingBannerIdx(idx);
      setBannerKey(b.key || '');
      setBannerTitle(b.title || '');
      setBannerDesc(b.desc || '');
      setBannerBg(b.bg || '#FFB347');
      setBannerBaseFlavour(b.baseFlavour || b.key || 'Mango');
      setBannerCustomSheet(b.customSheet || '');
      setBannerCustomFruitSlice(b.customFruitSlice || '');
      setBannerMacroAntioxidants(b.macros?.[0]?.[1] || 90);
      setBannerMacroVitC(b.macros?.[1]?.[1] || 85);
      setBannerMacroFibre(b.macros?.[2]?.[1] || 80);
    } else {
      setEditingBannerIdx(null);
      const p = FRUIT_PRESETS.Mango || {};
      setBannerKey(p.key || 'Mango');
      setBannerTitle(p.title || 'Sunburst Golden Mango');
      setBannerDesc(p.desc || 'Sun-kissed Ratnagiri Alphonso mangoes chilled with mint and tender coconut water.');
      setBannerBg(p.bg || '#FFB347');
      setBannerBaseFlavour(p.baseFlavour || 'Mango');
      setBannerCustomSheet('');
      setBannerCustomFruitSlice('');
      setBannerMacroAntioxidants(p.macros?.[0]?.[1] || 92);
      setBannerMacroVitC(p.macros?.[1]?.[1] || 88);
      setBannerMacroFibre(p.macros?.[2]?.[1] || 84);
    }
    setIsBannerModalOpen(true);
  };

  const handleFruitSliceUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setBannerCustomFruitSlice(event.target.result);
      showToast('Fruit slice photo loaded from computer!');
    };
    reader.readAsDataURL(file);
  };

  const handleBottleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setBannerCustomSheet(event.target.result);
      showToast('Custom bottle image loaded from computer!');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBanner = (e) => {
    e.preventDefault();
    const trimmedKey = bannerKey.trim();
    if (!trimmedKey) {
      showToast('Please provide a fruit flavour name');
      return;
    }

    const bannerObj = {
      key: trimmedKey,
      bg: bannerBg,
      title: bannerTitle.trim() || `${trimmedKey} Burst`,
      desc: bannerDesc.trim() || `Sun-ripened fresh ${trimmedKey} blended cold within hours of picking.`,
      baseFlavour: bannerBaseFlavour,
      customSheet: bannerCustomSheet.trim() || undefined,
      customFruitSlice: bannerCustomFruitSlice.trim() || undefined,
      macros: [
        ['Antioxidants', Number(bannerMacroAntioxidants) || 90],
        ['Vitamin C', Number(bannerMacroVitC) || 85],
        ['Natural Fibre', Number(bannerMacroFibre) || 80]
      ],
      stats: [
        ['145 kcal', 'Energy'],
        ['0g', 'Added Sugar'],
        ['290g', 'Whole Fruit']
      ]
    };

    if (editingBannerIdx !== null) {
      const updated = [...flavours];
      updated[editingBannerIdx] = bannerObj;
      updateFlavours(updated);
      showToast(`Updated "${bannerObj.key}" Hero Banner!`);
    } else {
      updateFlavours([...flavours, bannerObj]);
      showToast(`Published new "${bannerObj.key}" Hero Banner to storefront!`);
    }

    setIsBannerModalOpen(false);
  };

  const handleDeleteBanner = (idx) => {
    if (flavours.length <= 1) {
      showToast('You must keep at least 1 hero banner flavour.');
      return;
    }
    const name = flavours[idx]?.key;
    const filtered = flavours.filter((_, i) => i !== idx);
    updateFlavours(filtered);
    showToast(`Removed "${name}" from Hero Banners.`);
  };

  const handleResetBanners = () => {
    if (confirm('Reset all hero banners back to factory defaults (Berry, Kiwi, Banana, Strawberry)?')) {
      updateFlavours(DEFAULT_FLAVOURS);
      showToast('Hero banners reset to factory defaults.');
    }
  };

  if (authChecking) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F0B15', color: '#FFFFFF', fontFamily: "'Poppins', sans-serif" }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.2)', borderTopColor: '#FFFFFF', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <span style={{ fontSize: '14px', letterSpacing: '0.05em', color: 'rgba(255,255,255,0.8)' }}>Authenticating Isha Executive Console...</span>
        </div>
      </div>
    );
  }

  // 1. EXECUTIVE LOGIN SCREEN (When signed out)
  if (!isAdminLoggedIn) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(ellipse at 80% 20%, #2D1A3C 0%, #100C16 60%, #0A070E 100%)',
        padding: '24px',
        color: '#FFFFFF',
        fontFamily: "'Poppins', sans-serif"
      }}>
        <div style={{
          width: 'min(440px, 100%)',
          background: 'rgba(28, 20, 39, 0.75)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '28px',
          padding: 'clamp(32px, 5vw, 44px)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
          textAlign: 'center'
        }}>
          {/* Brand Insignia */}
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
            margin: '0 auto 18px',
            boxShadow: '0 10px 25px rgba(236,72,153,0.35)'
          }}>
            🍓
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.06)', padding: '4px 12px', borderRadius: '999px', fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: '12px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10B981' }} />
            ISHA OS v2.6 • ENTERPRISE
          </div>

          <h1 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '30px', fontWeight: 800, color: '#FFFFFF', marginBottom: '6px' }}>
            Store Management
          </h1>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', marginBottom: '26px' }}>
            Sign in with authorized administrator credentials.
          </p>

          {loginError && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#FCA5A5',
              padding: '10px 14px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: 600,
              marginBottom: '18px',
              textAlign: 'left'
            }}>
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} style={{ textAlign: 'left' }}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)', marginBottom: '6px' }}>
                Admin Email
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                placeholder="admin@isha.com"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  outline: 'none',
                  fontSize: '13px',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#FFFFFF'
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)' }}>
                  Password
                </label>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>
                  Default: <strong style={{ color: '#FCD34D' }}>admin123</strong>
                </span>
              </div>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                placeholder="Enter password..."
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  outline: 'none',
                  fontSize: '13px',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#FFFFFF'
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '13px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
                border: 'none',
                boxShadow: '0 8px 25px rgba(236,72,153,0.35)',
                transition: 'transform 0.15s ease'
              }}
            >
              Sign In to Console →
            </button>
          </form>

          <div style={{ marginTop: '24px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '18px' }}>
            <Link
              href="/"
              style={{
                fontSize: '12px',
                color: 'rgba(255,255,255,0.6)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              ← Return to Isha Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. ULTRA-PREMIUM MODERN EXECUTIVE DASHBOARD
  const navTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '⚡' },
    { id: 'hero-banners', label: 'Hero Studio', count: flavours.length, icon: '🎨' },
    { id: 'products', label: 'Smoothies Catalog', count: products.length, icon: '🥤' },
    { id: 'orders', label: 'Live Orders', count: orders.length, icon: '📦' },
    { id: 'reviews', label: 'Customer Reviews', count: reviews.length, icon: '⭐' },
    { id: 'offers', label: 'Promo Discounts', count: offers.length, icon: '🏷️' }
  ];

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '100vw',
      overflow: 'hidden',
      background: '#F8F6FA',
      color: '#1E1528',
      fontFamily: "'Poppins', sans-serif"
    }}>
      {/* =========================================================================
          LEFT EXECUTIVE OBSIDIAN SIDEBAR (STICKY & NEVER SCROLLS)
          ========================================================================= */}
      <aside style={{
        width: '260px',
        height: '100vh',
        background: '#150E1F',
        borderRight: '1px solid rgba(255,255,255,0.08)',
        color: '#FFFFFF',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
        overflowY: 'auto',
        position: 'sticky',
        top: 0
      }}>
        <div>
          {/* Brand Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0 8px', marginBottom: '28px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              boxShadow: '0 8px 20px rgba(236,72,153,0.3)'
            }}>
              🍓
            </div>
            <div>
              <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '20px', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.01em' }}>
                Isha Executive
              </div>
              <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.45)', marginTop: '3px' }}>
                Store OS • v2.6
              </div>
            </div>
          </div>

          {/* Navigation Section */}
          <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', padding: '0 12px', marginBottom: '10px', fontWeight: 700 }}>
            Management
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {navTabs.map((tab) => {
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCurrentTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.65)',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '13px',
                    background: isActive ? 'linear-gradient(90deg, rgba(236,72,153,0.18) 0%, rgba(139,92,246,0.18) 100%)' : 'transparent',
                    border: isActive ? '1px solid rgba(236,72,153,0.3)' : '1px solid transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '16px' }}>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span style={{
                      fontSize: '11px',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: isActive ? '#EC4899' : 'rgba(255,255,255,0.1)',
                      color: '#FFFFFF',
                      fontWeight: 700
                    }}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout in Sidebar Footer */}
        <div style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '16px',
          padding: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10B981, #06B6D4)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              AD
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                Isha SuperAdmin
              </div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.45)', whiteSpace: 'nowrap' }}>
                admin@isha.com
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textAlign: 'center',
                padding: '7px 8px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.08)',
                color: 'rgba(255,255,255,0.85)',
                fontSize: '11px',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              Live Store ↗
            </a>
            <button
              type="button"
              onClick={handleAdminLogout}
              style={{
                padding: '7px 8px',
                borderRadius: '8px',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#FCA5A5',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* =========================================================================
          RIGHT MAIN CONTENT AREA
          ========================================================================= */}
      <main style={{ flex: 1, height: '100vh', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {/* Top Floating Glass Header */}
        <header style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          background: 'rgba(248, 246, 250, 0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(30, 21, 40, 0.06)',
          padding: '16px clamp(20px, 3.5vw, 44px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap'
        }}>
          {/* Breadcrumb & Search */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 300px' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--plum-soft)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Store Console / {currentTab}
              </div>
              <h1 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '24px', fontWeight: 800, margin: 0, lineHeight: 1.1 }}>
                {currentTab === 'dashboard' && 'Executive Performance'}
                {currentTab === 'hero-banners' && 'Hero Studio & Fruit Varieties'}
                {currentTab === 'products' && 'Smoothie Product Catalog'}
                {currentTab === 'orders' && 'Real-time Customer Orders'}
                {currentTab === 'reviews' && 'Verified Community Reviews'}
                {currentTab === 'offers' && 'Promo Codes & Marketing'}
              </h1>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: '#ECFDF5',
              border: '1px solid #A7F3D0',
              color: '#065F46',
              fontSize: '12px',
              fontWeight: 700
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10B981' }} />
              Live &amp; Synced
            </div>

            <button
              type="button"
              onClick={() => openBannerModal(null)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#FFFFFF',
                color: '#1E1528',
                padding: '9px 16px',
                borderRadius: '12px',
                border: '1px solid rgba(30, 21, 40, 0.1)',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
              }}
            >
              <span>🎨</span>
              <span>+ Add Hero Fruit</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAddProductOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'linear-gradient(135deg, #2A1E36 0%, #4D325E 100%)',
                color: '#FFFFFF',
                padding: '9px 18px',
                borderRadius: '12px',
                border: 'none',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(42,30,54,0.25)'
              }}
            >
              <span>+</span>
              <span>New Smoothie</span>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#FFFFFF',
                color: 'var(--plum)',
                padding: '9px 16px',
                borderRadius: '12px',
                border: '1px solid rgba(30, 21, 40, 0.1)',
                fontWeight: 600,
                fontSize: '12px',
                textDecoration: 'none',
                cursor: 'pointer'
              }}
            >
              <span>Preview Store</span>
              <span>↗</span>
            </a>
          </div>
        </header>

        {/* Content Body */}
        <div style={{ padding: '28px clamp(20px, 3.5vw, 44px)', flex: 1 }}>
          {/* =========================================================================
              EXECUTIVE KPI STATS CARDS
              ========================================================================= */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '28px' }}>
            {/* Metric 1 */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              padding: '20px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #10B981, #06B6D4)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--plum-soft)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Gross Revenue</span>
                <span style={{ fontSize: '11px', color: '#10B981', background: '#ECFDF5', padding: '3px 8px', borderRadius: '999px', fontWeight: 700 }}>+18.4%</span>
              </div>
              <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '32px', fontWeight: 800, color: '#1E1528', lineHeight: 1.1 }}>
                ₹14,840
              </div>
              <div style={{ fontSize: '12px', color: 'var(--plum-soft)', marginTop: '4px' }}>
                Across 14 orders this cycle
              </div>
            </div>

            {/* Metric 2 */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              padding: '20px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #8B5CF6, #EC4899)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--plum-soft)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Customer Orders</span>
                <span style={{ fontSize: '11px', color: '#8B5CF6', background: '#F5F3FF', padding: '3px 8px', borderRadius: '999px', fontWeight: 700 }}>100% on time</span>
              </div>
              <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '32px', fontWeight: 800, color: '#1E1528', lineHeight: 1.1 }}>
                {orders.length}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--plum-soft)', marginTop: '4px' }}>
                Chilled dispatch active
              </div>
            </div>

            {/* Metric 3 */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              padding: '20px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #F59E0B, #EF4444)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--plum-soft)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Hero Studio Banners</span>
                <span style={{ fontSize: '11px', color: '#F59E0B', background: '#FFFBEB', padding: '3px 8px', borderRadius: '999px', fontWeight: 700 }}>3D Animated</span>
              </div>
              <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '32px', fontWeight: 800, color: '#1E1528', lineHeight: 1.1 }}>
                {flavours.length} Fruits
              </div>
              <div style={{ fontSize: '12px', color: 'var(--plum-soft)', marginTop: '4px' }}>
                Rotating every 4.5 seconds
              </div>
            </div>

            {/* Metric 4 */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              padding: '20px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #EC4899, #F43F5E)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--plum-soft)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Storefront Rating</span>
                <span style={{ fontSize: '11px', color: '#EC4899', background: '#FDF2F8', padding: '3px 8px', borderRadius: '999px', fontWeight: 700 }}>★ Verified</span>
              </div>
              <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '32px', fontWeight: 800, color: '#1E1528', lineHeight: 1.1 }}>
                4.9 ★
              </div>
              <div style={{ fontSize: '12px', color: 'var(--plum-soft)', marginTop: '4px' }}>
                From {reviews.length} smoothie lovers
              </div>
            </div>
          </div>

          {/* =========================================================================
              STUDIO: HERO BANNERS & FRUIT VARIETIES (UNLIMITED & DYNAMIC)
              ========================================================================= */}
          {(currentTab === 'dashboard' || currentTab === 'hero-banners') && (
            <section style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '28px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.03)',
              marginBottom: '28px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px', flexWrap: 'wrap', gap: '14px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h2 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, margin: 0 }}>
                      Hero Banner Studio &amp; Fruit Varieties
                    </h2>
                    <span style={{ background: '#F4EFF8', color: 'var(--plum)', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '999px' }}>
                      {flavours.length} Active Slides
                    </span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--plum-soft)', margin: '4px 0 0' }}>
                    Control the full-screen 3D animated hero slider, fruit wordmarks, background hex colors, and flying fruit slices shown on your store homepage.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => openBannerModal(null)}
                    style={{
                      background: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
                      color: '#FFFFFF',
                      padding: '9px 18px',
                      borderRadius: '12px',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '12px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(236,72,153,0.3)'
                    }}
                  >
                    + Add Any Fruit Banner
                  </button>
                  <button
                    type="button"
                    onClick={handleResetBanners}
                    style={{
                      background: '#F4EFF8',
                      color: 'var(--plum-soft)',
                      padding: '9px 14px',
                      borderRadius: '12px',
                      border: '1px solid rgba(30, 21, 40, 0.08)',
                      fontWeight: 600,
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    Reset Defaults
                  </button>
                </div>
              </div>

              {/* Cards Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {flavours.map((flv, idx) => (
                  <div
                    key={flv.key + idx}
                    style={{
                      border: '1px solid rgba(30, 21, 40, 0.08)',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      background: '#FFFFFF',
                      boxShadow: '0 6px 18px rgba(0,0,0,0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                    }}
                  >
                    {/* Live Hero Simulation Strip */}
                    <div style={{
                      height: '130px',
                      background: flv.bg,
                      position: 'relative',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      overflow: 'hidden'
                    }}>
                      {/* Big Typography Watermark */}
                      <span style={{
                        position: 'absolute',
                        right: '8px',
                        bottom: '-12px',
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 900,
                        fontSize: '56px',
                        color: 'rgba(255,255,255,0.28)',
                        lineHeight: 1,
                        pointerEvents: 'none',
                        letterSpacing: '-0.02em'
                      }}>
                        {flv.key}
                      </span>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{
                          background: 'rgba(255,255,255,0.85)',
                          backdropFilter: 'blur(6px)',
                          padding: '3px 10px',
                          borderRadius: '999px',
                          fontSize: '11px',
                          fontWeight: 800,
                          color: '#1E1528'
                        }}>
                          Slide #{idx + 1}
                        </span>

                        <span style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#FFFFFF',
                          textShadow: '0 1px 4px rgba(0,0,0,0.3)',
                          background: 'rgba(0,0,0,0.2)',
                          padding: '2px 8px',
                          borderRadius: '6px'
                        }}>
                          {flv.bg}
                        </span>
                      </div>

                      <div>
                        <div style={{ color: '#FFFFFF', fontWeight: 800, fontSize: '18px', textShadow: '0 2px 8px rgba(0,0,0,0.35)', fontFamily: "'Baloo 2', sans-serif" }}>
                          {flv.title}
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <p style={{ fontSize: '12px', color: 'var(--plum-soft)', lineHeight: 1.55, margin: '0 0 14px' }}>
                          {flv.desc}
                        </p>

                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                          <span style={{ fontSize: '11px', background: '#F8F6FA', padding: '4px 9px', borderRadius: '8px', fontWeight: 600, color: '#332A3D' }}>
                            Base: {flv.baseFlavour || flv.key}
                          </span>
                          {flv.customFruitSlice && (
                            <span style={{ fontSize: '11px', background: '#ECFDF5', color: '#065F46', padding: '4px 9px', borderRadius: '8px', fontWeight: 700 }}>
                              ✓ Custom Slice
                            </span>
                          )}
                          {flv.customSheet && (
                            <span style={{ fontSize: '11px', background: '#F5F3FF', color: '#5B21B6', padding: '4px 9px', borderRadius: '8px', fontWeight: 700 }}>
                              ✓ Custom Bottle
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid rgba(30,21,40,0.06)', paddingTop: '12px' }}>
                        <button
                          type="button"
                          onClick={() => openBannerModal(idx)}
                          style={{
                            flex: 1,
                            padding: '8px 14px',
                            borderRadius: '10px',
                            background: '#F4EFF8',
                            border: '1px solid rgba(30, 21, 40, 0.08)',
                            color: 'var(--plum)',
                            fontWeight: 700,
                            fontSize: '12px',
                            cursor: 'pointer'
                          }}
                        >
                          ✏️ Edit Slide
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBanner(idx)}
                          style={{
                            padding: '8px 14px',
                            borderRadius: '10px',
                            background: '#FEE2E2',
                            border: 'none',
                            color: '#991B1B',
                            fontWeight: 700,
                            fontSize: '12px',
                            cursor: 'pointer'
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* =========================================================================
              CUSTOMER ORDERS TABLE
              ========================================================================= */}
          {(currentTab === 'dashboard' || currentTab === 'orders') && (
            <section style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '28px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.03)',
              marginBottom: '28px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <div>
                  <h2 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, margin: 0 }}>
                    Customer Orders Pipeline
                  </h2>
                  <p style={{ fontSize: '13px', color: 'var(--plum-soft)', margin: '4px 0 0' }}>
                    Incoming store orders and real-time fulfillment tracker.
                  </p>
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #EBE6F0', color: 'var(--plum-soft)' }}>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Order ID</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Customer</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Items</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Amount</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Gateway</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Status</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o, idx) => {
                      const isDelivered = o.status === 'delivered';
                      const isProcessing = o.status === 'processing';
                      return (
                        <tr key={o.id} style={{ borderBottom: '1px solid #F4F0F7' }}>
                          <td style={{ padding: '14px', fontWeight: 700, color: 'var(--plum)' }}>
                            {o.id}
                            <div style={{ fontSize: '11px', fontWeight: 500, color: 'var(--plum-soft)' }}>{o.time}</div>
                          </td>
                          <td style={{ padding: '14px' }}>
                            <div style={{ fontWeight: 600 }}>{o.customer}</div>
                            <div style={{ fontSize: '11px', color: 'var(--plum-soft)' }}>{o.email}</div>
                          </td>
                          <td style={{ padding: '14px', color: '#332A3D', fontWeight: 500 }}>{o.items}</td>
                          <td style={{ padding: '14px', fontWeight: 800, color: 'var(--plum)' }}>{o.total}</td>
                          <td style={{ padding: '14px' }}>
                            <span style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '6px', background: '#F4EFF8', fontWeight: 600 }}>
                              {o.payment}
                            </span>
                          </td>
                          <td style={{ padding: '14px' }}>
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              padding: '4px 10px',
                              borderRadius: '999px',
                              fontSize: '11px',
                              fontWeight: 700,
                              background: isDelivered ? '#ECFDF5' : isProcessing ? '#EFF6FF' : '#FFFBEB',
                              color: isDelivered ? '#065F46' : isProcessing ? '#1E40AF' : '#92400E'
                            }}>
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: isDelivered ? '#10B981' : isProcessing ? '#3B82F6' : '#F59E0B' }} />
                              {o.status.toUpperCase()}
                            </span>
                          </td>
                          <td style={{ padding: '14px', textAlign: 'right' }}>
                            <button
                              type="button"
                              onClick={() => toggleOrderStatus(idx)}
                              style={{
                                padding: '6px 12px',
                                borderRadius: '8px',
                                border: '1px solid rgba(30, 21, 40, 0.1)',
                                background: '#FFFFFF',
                                color: '#1E1528',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontWeight: 600
                              }}
                            >
                              Advance →
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* =========================================================================
              PRODUCTS CATALOG
              ========================================================================= */}
          {(currentTab === 'dashboard' || currentTab === 'products') && (
            <section style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '28px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.03)',
              marginBottom: '28px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <div>
                  <h2 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, margin: 0 }}>
                    Smoothies Product Catalog ({products.length})
                  </h2>
                  <p style={{ fontSize: '13px', color: 'var(--plum-soft)', margin: '4px 0 0' }}>
                    Manage bottle pricing, inventory counts, and seasonal batches.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddProductOpen(true)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '10px',
                    background: 'var(--plum)',
                    color: '#FFFFFF',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  + Add Smoothie
                </button>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #EBE6F0', color: 'var(--plum-soft)' }}>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Smoothie Name</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Flavour Base</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Price</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Inventory</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Category</th>
                      <th style={{ padding: '12px 14px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p._id} style={{ borderBottom: '1px solid #F4F0F7' }}>
                        <td style={{ padding: '14px', fontWeight: 700, color: 'var(--plum)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: p.bg || '#C2B0DC' }} />
                            <span>{p.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '14px' }}>
                          <span style={{ padding: '3px 9px', borderRadius: '6px', background: '#F8F6FA', fontSize: '12px', fontWeight: 600 }}>
                            {p.flavour}
                          </span>
                        </td>
                        <td style={{ padding: '14px', fontWeight: 800 }}>₹{p.price}</td>
                        <td style={{ padding: '14px' }}>
                          <span style={{ color: p.stock < 20 ? '#DC2626' : '#059669', fontWeight: 600 }}>
                            {p.stock || 50} in stock
                          </span>
                        </td>
                        <td style={{ padding: '14px', textTransform: 'capitalize', color: 'var(--plum-soft)' }}>{p.category}</td>
                        <td style={{ padding: '14px', textAlign: 'right' }}>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(p._id)}
                            style={{
                              padding: '5px 12px',
                              borderRadius: '8px',
                              border: 'none',
                              background: '#FEE2E2',
                              color: '#991B1B',
                              cursor: 'pointer',
                              fontSize: '12px',
                              fontWeight: 700
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* =========================================================================
              CUSTOMER REVIEWS
              ========================================================================= */}
          {(currentTab === 'dashboard' || currentTab === 'reviews') && (
            <section style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '28px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.03)',
              marginBottom: '28px'
            }}>
              <h2 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, margin: '0 0 16px' }}>
                Customer Feedback &amp; Ratings ({reviews.length})
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                {reviews.map((r) => (
                  <div key={r._id} style={{
                    padding: '16px',
                    borderRadius: '16px',
                    background: '#F8F6FA',
                    border: '1px solid rgba(30,21,40,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <span style={{ fontWeight: 700, fontSize: '13px' }}>{r.customerName}</span>
                        <span style={{ color: '#F59E0B', fontSize: '12px' }}>{'★'.repeat(r.rating || 5)}</span>
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--plum-soft)', lineHeight: 1.5, margin: '0 0 10px' }}>
                        “{r.comment}”
                      </p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(30,21,40,0.05)', paddingTop: '8px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--plum)' }}>Flavour: {r.flavour}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setReviews((prev) => prev.filter((item) => item._id !== r._id));
                          showToast('Review removed from storefront.');
                        }}
                        style={{ background: 'none', border: 'none', color: '#DC2626', fontWeight: 700, fontSize: '11px', cursor: 'pointer' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* =========================================================================
              PROMOTIONS & OFFERS
              ========================================================================= */}
          {(currentTab === 'dashboard' || currentTab === 'offers') && (
            <section style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '28px',
              border: '1px solid rgba(30, 21, 40, 0.06)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.03)'
            }}>
              <h2 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, margin: '0 0 16px' }}>
                Active Promotional Campaigns
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                {offers.map((off) => (
                  <div key={off.code} style={{
                    padding: '20px',
                    borderRadius: '16px',
                    background: '#F8F6FA',
                    border: '1px solid rgba(30,21,40,0.06)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, color: 'var(--plum)' }}>
                        {off.code}
                      </span>
                      <span style={{ background: '#ECFDF5', color: '#065F46', fontSize: '11px', fontWeight: 700, padding: '3px 8px', borderRadius: '999px' }}>
                        {off.status}
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#1E1528' }}>{off.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--plum-soft)', marginTop: '4px' }}>Benefit: {off.discount} • Used {off.uses} times</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* =========================================================================
          MODAL: HERO STUDIO BANNER & FRUIT CREATOR
          ========================================================================= */}
      {isBannerModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,11,21,0.65)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: '20px' }}>
          <div style={{ width: 'min(580px, 100%)', background: '#FFFFFF', borderRadius: '28px', padding: '32px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 30px 80px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '24px', fontWeight: 800, margin: 0 }}>
                  {editingBannerIdx !== null ? 'Configure Hero Banner Slide' : 'Add Any Fruit Hero Slide'}
                </h3>
                <p style={{ fontSize: '12px', color: 'var(--plum-soft)', margin: '3px 0 0' }}>
                  Create or edit full-screen 3D animated hero banners on the live storefront.
                </p>
              </div>
              <button type="button" onClick={() => setIsBannerModalOpen(false)} style={{ cursor: 'pointer', fontSize: '20px', color: 'var(--plum-soft)', background: 'none', border: 'none' }}>✕</button>
            </div>

            <form onSubmit={handleSaveBanner}>
              {/* Quick Preset Selector */}
              <div style={{ marginBottom: '18px', background: '#F8F6FA', padding: '16px', borderRadius: '18px', border: '1px solid rgba(30,21,40,0.06)' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '8px' }}>
                  ⚡ Quick Fruit Presets (One-click auto-fill)
                </label>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {Object.keys(FRUIT_PRESETS).map((key) => {
                    const p = FRUIT_PRESETS[key];
                    const isSelected = bannerKey.toLowerCase() === key.toLowerCase();
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setBannerKey(p.key);
                          setBannerTitle(p.title);
                          setBannerDesc(p.desc);
                          setBannerBg(p.bg);
                          setBannerBaseFlavour(p.baseFlavour || p.key);
                          setBannerMacroAntioxidants(p.macros?.[0]?.[1] || 90);
                          setBannerMacroVitC(p.macros?.[1]?.[1] || 85);
                          setBannerMacroFibre(p.macros?.[2]?.[1] || 80);
                        }}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '999px',
                          border: isSelected ? '2px solid var(--plum)' : '1px solid rgba(30,21,40,0.1)',
                          background: isSelected ? 'var(--plum)' : '#FFFFFF',
                          color: isSelected ? '#FFFFFF' : 'var(--plum)',
                          fontSize: '12px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                      >
                        <span>{p.emoji || '🥤'}</span>
                        <span>{p.key}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fruit Name & Motion Base */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px' }}>
                    Fruit Name (Wordmark)
                  </label>
                  <input
                    type="text"
                    value={bannerKey}
                    onChange={(e) => setBannerKey(e.target.value)}
                    required
                    placeholder="e.g. Pineapple, Dragonfruit, Lychee"
                    style={{ width: '100%', padding: '11px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.12)', outline: 'none', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px' }}>
                    Motion Physics Style
                  </label>
                  <select
                    value={bannerBaseFlavour}
                    onChange={(e) => setBannerBaseFlavour(e.target.value)}
                    style={{ width: '100%', padding: '11px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.12)', outline: 'none', fontSize: '13px' }}
                  >
                    <option value="Mango">🥭 Tropical Slices (Mango, Pineapple, Peach)</option>
                    <option value="Cherry">🍒 Berry Cluster (Cherry, Blueberry, Cranberry)</option>
                    <option value="Guava">🍈 Soft Melons (Guava, Papaya, Watermelon)</option>
                    <option value="Orange">🍊 Citrus Wheels (Orange, Lemon, Lime, Kiwi)</option>
                    <option value="Strawberry">🍓 Berry Float (Strawberry, Jamun)</option>
                    <option value="Banana">🍌 Creamy Oats (Banana, Avocado, Coconut)</option>
                  </select>
                </div>
              </div>

              {/* File Uploads for Fruit Slice & Bottle */}
              <div style={{ marginBottom: '16px', background: '#F8F6FA', padding: '16px', borderRadius: '18px', border: '1px solid rgba(30,21,40,0.06)' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '8px' }}>
                  🍃 Custom Fruit Photo / Slice (Upload from Computer)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'center' }}>
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFruitSliceUpload}
                      style={{ fontSize: '11px', width: '100%' }}
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={bannerCustomFruitSlice}
                      onChange={(e) => setBannerCustomFruitSlice(e.target.value)}
                      placeholder="or paste image URL..."
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '10px', border: '1px solid rgba(30,21,40,0.1)', fontSize: '12px' }}
                    />
                  </div>
                </div>
                {bannerCustomFruitSlice && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                    <span style={{ fontSize: '11px', color: '#059669', fontWeight: 700 }}>✓ Custom Fruit Photo Loaded:</span>
                    <img src={bannerCustomFruitSlice} alt="Preview" style={{ width: '32px', height: '32px', objectFit: 'contain', borderRadius: '6px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.1)' }} />
                    <button type="button" onClick={() => setBannerCustomFruitSlice('')} style={{ fontSize: '11px', color: '#DC2626', cursor: 'pointer', fontWeight: 600, background: 'none', border: 'none' }}>Remove</button>
                  </div>
                )}
              </div>

              {/* Title & Description */}
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px' }}>
                  Banner Headline
                </label>
                <input
                  type="text"
                  value={bannerTitle}
                  onChange={(e) => setBannerTitle(e.target.value)}
                  required
                  placeholder="e.g. Tropical Golden Pineapple Splash"
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.12)', outline: 'none', fontSize: '13px' }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '5px' }}>
                  Description / Story
                </label>
                <textarea
                  value={bannerDesc}
                  onChange={(e) => setBannerDesc(e.target.value)}
                  required
                  rows={2}
                  placeholder="e.g. Freshly crushed tropical fruit cold-pressed with mint and tender coconut water."
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.12)', outline: 'none', fontSize: '13px' }}
                />
              </div>

              {/* Theme Color Picker */}
              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>
                  Background Theme Color (HEX)
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <input
                    type="color"
                    value={bannerBg}
                    onChange={(e) => setBannerBg(e.target.value)}
                    style={{ width: '44px', height: '44px', borderRadius: '12px', border: 'none', cursor: 'pointer', padding: 0 }}
                  />
                  <input
                    type="text"
                    value={bannerBg}
                    onChange={(e) => setBannerBg(e.target.value)}
                    style={{ flex: 1, padding: '11px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.12)', outline: 'none', fontSize: '13px', fontWeight: 700 }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {PRESET_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setBannerBg(c)}
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: c,
                        border: bannerBg.toLowerCase() === c.toLowerCase() ? '2px solid #1E1528' : '2px solid transparent',
                        cursor: 'pointer'
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Nutrition Macros */}
              <div style={{ marginBottom: '20px', background: '#F8F6FA', padding: '16px', borderRadius: '18px', border: '1px solid rgba(30,21,40,0.06)' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, marginBottom: '10px' }}>Inside Bottle Daily Boost (%)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: 'var(--plum-soft)', marginBottom: '3px' }}>Antioxidants %</label>
                    <input
                      type="number"
                      value={bannerMacroAntioxidants}
                      onChange={(e) => setBannerMacroAntioxidants(e.target.value)}
                      style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid rgba(30,21,40,0.1)', fontSize: '13px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: 'var(--plum-soft)', marginBottom: '3px' }}>Vitamin C %</label>
                    <input
                      type="number"
                      value={bannerMacroVitC}
                      onChange={(e) => setBannerMacroVitC(e.target.value)}
                      style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid rgba(30,21,40,0.1)', fontSize: '13px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', color: 'var(--plum-soft)', marginBottom: '3px' }}>Fibre %</label>
                    <input
                      type="number"
                      value={bannerMacroFibre}
                      onChange={(e) => setBannerMacroFibre(e.target.value)}
                      style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid rgba(30,21,40,0.1)', fontSize: '13px' }}
                    />
                  </div>
                </div>
              </div>

              {/* Live Preview Strip */}
              <div style={{
                borderRadius: '16px',
                background: bannerBg,
                color: '#FFFFFF',
                padding: '16px',
                marginBottom: '20px',
                textAlign: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.08)'
              }}>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700, opacity: 0.9 }}>
                  Storefront Simulation
                </div>
                <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '22px', fontWeight: 800, marginTop: '4px' }}>
                  {bannerTitle || 'Fruit Title'}
                </div>
                <div style={{ fontSize: '12px', opacity: 0.9 }}>
                  Color: {bannerBg} • Wordmark: {bannerKey || 'Fruit'}
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'pointer',
                  border: 'none',
                  boxShadow: '0 8px 24px rgba(236,72,153,0.35)'
                }}
              >
                {editingBannerIdx !== null ? 'Save Changes to Hero Slide' : 'Publish New Hero Slide Live ⚡'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD SMOOTHIE PRODUCT */}
      {isAddProductOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,11,21,0.65)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: '20px' }}>
          <div style={{ width: 'min(500px, 100%)', background: '#FFFFFF', borderRadius: '28px', padding: '30px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 30px 80px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '24px', fontWeight: 800, margin: 0 }}>Create New Smoothie</h3>
              <button type="button" onClick={() => setIsAddProductOpen(false)} style={{ cursor: 'pointer', fontSize: '18px', background: 'none', border: 'none' }}>✕</button>
            </div>
            <form onSubmit={handleCreateProduct}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Name</label>
                <input type="text" value={newProdName} onChange={(e) => setNewProdName(e.target.value)} required placeholder="e.g. Alphonso Mango Pulp" style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.1)', outline: 'none' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Flavour Base</label>
                  <select value={newProdFlavour} onChange={(e) => setNewProdFlavour(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.1)', outline: 'none' }}>
                    {flavours.map((f) => (
                      <option key={f.key} value={f.key}>{f.key}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Category</label>
                  <select value={newProdCat} onChange={(e) => setNewProdCat(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.1)', outline: 'none' }}>
                    <option value="single">Single Bottle</option>
                    <option value="pack">Value Box</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Price (₹)</label>
                  <input type="number" value={newProdPrice} onChange={(e) => setNewProdPrice(e.target.value)} required style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.1)', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Stock Quantity</label>
                  <input type="number" value={newProdStock} onChange={(e) => setNewProdStock(e.target.value)} required style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.1)', outline: 'none' }} />
                </div>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Badge Label</label>
                <input type="text" value={newProdBadge} onChange={(e) => setNewProdBadge(e.target.value)} placeholder="e.g. Seasonal Drop, Bestseller" style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.1)', outline: 'none' }} />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>Description</label>
                <textarea value={newProdNotes} onChange={(e) => setNewProdNotes(e.target.value)} required rows={2} placeholder="Ingredients and blend details..." style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(30,21,40,0.1)', outline: 'none' }} />
              </div>
              <button type="submit" style={{ width: '100%', padding: '12px', borderRadius: '12px', background: 'var(--plum)', color: '#FFFFFF', fontWeight: 700, fontSize: '14px', cursor: 'pointer', border: 'none' }}>
                Save &amp; Publish Smoothie
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
