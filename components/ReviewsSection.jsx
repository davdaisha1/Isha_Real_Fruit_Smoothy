'use client';

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function ReviewsSection() {
  const { reviews, setReviews, flavours, showToast } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [flavour, setFlavour] = useState('Strawberry');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (comment.trim().length < 8) {
      setError('Please write at least 8 characters for your review.');
      return;
    }
    setError('');

    const newRev = {
      _id: 'r-' + Date.now(),
      customerName: customerName.trim(),
      flavour,
      rating,
      comment: comment.trim()
    };

    setReviews([newRev, ...reviews]);
    setCustomerName('');
    setComment('');
    setRating(5);
    showToast('Thank you! Your verified review has been submitted.');
  };

  return (
    <section className="section section-alt reveal" id="reviews">
      <div className="container">
        <div>
          <span className="eyebrow">★ 4.9 / 5 Verified Sippers</span>
          <h2 className="section-title">Loved Across Morning Routines</h2>
          <p className="section-sub">Thousands of daily smoothie lovers start their mornings with chilled Isha bottles.</p>
        </div>

        {/* Reviews Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
          marginTop: '36px'
        }}>
          {reviews.map((r) => {
            const flvObj = flavours.find((f) => f.key.toLowerCase() === (r.flavour || '').toLowerCase());
            const tagBg = flvObj ? flvObj.bg : '#F2AFC0';

            return (
              <div
                key={r._id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '24px',
                  padding: '26px',
                  border: '1px solid var(--border-soft)',
                  boxShadow: 'var(--shadow-card)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px'
                }}
              >
                <div>
                  <div style={{ color: '#F59E0B', fontSize: '16px', letterSpacing: '2px' }}>
                    {'★'.repeat(r.rating || 5)}
                  </div>
                  <p style={{ fontSize: '14px', lineHeight: 1.65, marginTop: '10px' }}>“{r.comment}”</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: 'var(--plum-soft)', fontWeight: 600 }}>
                  <span>{r.customerName}</span>
                  <span style={{ padding: '4px 11px', borderRadius: '999px', background: tagBg, color: 'var(--plum)', fontWeight: 700, fontSize: '11px' }}>
                    {r.flavour}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Review Submission Form */}
        <div style={{
          marginTop: '40px',
          background: '#FFFFFF',
          borderRadius: '28px',
          padding: 'clamp(24px, 3.5vw, 38px)',
          border: '1px solid var(--border-soft)',
          boxShadow: 'var(--shadow-card)'
        }}>
          <span className="eyebrow">Share Your Sip</span>
          <h3 style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '28px', fontWeight: 800, marginBottom: '6px' }}>Write a Verified Review</h3>
          <p style={{ fontSize: '13px', color: 'var(--plum-soft)' }}>Tell us about the freshness, texture, and natural orchard taste.</p>

          <form onSubmit={handleSubmit} style={{ marginTop: '18px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Your Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Meera Joshi"
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '14px', border: '1px solid var(--border-soft)', background: 'var(--cream-alt)', outline: 'none' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Flavour Tasted</label>
                <select
                  value={flavour}
                  onChange={(e) => setFlavour(e.target.value)}
                  style={{ width: '100%', padding: '11px 14px', borderRadius: '14px', border: '1px solid var(--border-soft)', background: 'var(--cream-alt)', outline: 'none' }}
                >
                  {flavours.map((f) => (
                    <option key={f.key} value={f.key}>{f.title || f.key}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Rating</label>
                <div style={{ display: 'flex', gap: '6px', paddingTop: '4px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      style={{ fontSize: '24px', color: star <= rating ? '#F59E0B' : '#D8D1E0', cursor: 'pointer' }}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginTop: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>Your Review</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={2}
                placeholder="Describe your cold-pressed experience..."
                style={{ width: '100%', padding: '11px 14px', borderRadius: '14px', border: '1px solid var(--border-soft)', background: 'var(--cream-alt)', outline: 'none', resize: 'vertical' }}
                required
              />
            </div>

            {error && <div style={{ color: '#B93855', fontSize: '12px', fontWeight: 600, marginTop: '6px' }}>{error}</div>}

            <button
              type="submit"
              style={{
                marginTop: '12px',
                padding: '12px 28px',
                borderRadius: '999px',
                background: 'var(--plum)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              Submit Review →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
