'use client';

import React, { useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { SHEETS, BOXES } from '../lib/constants';

const ORBIT_COORDS = [
  { item: 1, w: 72, top: '14%', left: '14%', mult: -1 },
  { item: 2, w: 76, top: '18%', right: '14%', mult: 1 },
  { item: 3, w: 74, bottom: '14%', left: '18%', mult: 1.2 }
];

export default function NutritionLab() {
  const { flavours, activeFlavour, switchFlavour } = useStore();
  const stageRef = useRef(null);
  const bottleRef = useRef(null);
  const orbitRefs = useRef([]);

  const sk = activeFlavour?.key || 'Berry';
  const baseKey = activeFlavour?.baseFlavour || (BOXES[sk] ? sk : 'Berry');
  const sheetUrl = activeFlavour?.customSheet || SHEETS[sk] || SHEETS[baseKey] || SHEETS.Berry;
  const boxes = BOXES[sk] || BOXES[baseKey] || BOXES.Berry;

  const [bx0, by0, bw0, bh0] = boxes[0];
  const bottleScale = 155 / bw0;

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (stageRef.current && bottleRef.current) {
            const rect = stageRef.current.getBoundingClientRect();
            const vh = window.innerHeight;
            const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh));

            bottleRef.current.style.transform = `rotate(${progress * 14}deg) scale(${1 + (1 - Math.abs(progress)) * 0.08})`;

            ORBIT_COORDS.forEach((orb, idx) => {
              const el = orbitRefs.current[idx];
              if (el) {
                el.style.transform = `translate3d(0, ${progress * 38 * orb.mult}px, 0) rotate(${progress * 45 * orb.mult}deg)`;
              }
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="section section-alt reveal" id="lab">
      <div className="container">
        <div style={{
          background: '#FFFFFF',
          borderRadius: '32px',
          padding: 'clamp(24px, 4vw, 52px)',
          border: '1px solid var(--border-soft)',
          boxShadow: 'var(--shadow-card)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}>
          {/* Visual Lab Stage with Orbiting Animated Fruits & Tilted Bottle */}
          <div
            ref={stageRef}
            style={{
              height: '380px',
              borderRadius: '26px',
              background: activeFlavour.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              transition: 'background 0.4s ease'
            }}
          >
            {/* Center Tilting Bottle */}
            <div
              ref={bottleRef}
              className="lab-bottle-tilt"
              style={{
                width: '155px',
                height: `${bh0 * bottleScale}px`,
                backgroundImage: `url("${sheetUrl}")`,
                backgroundSize: `${2048 * bottleScale}px ${2048 * bottleScale}px`,
                backgroundPosition: `${-bx0 * bottleScale}px ${-by0 * bottleScale}px`,
                backgroundRepeat: 'no-repeat',
                filter: 'drop-shadow(0 20px 28px rgba(42,30,54,0.22))'
              }}
            />

            {/* Orbiting Fruit Sprites */}
            {ORBIT_COORDS.map((orb, idx) => {
              const box = boxes[orb.item] || boxes[1];
              const [bx, by, bw, bh] = box;
              const s = orb.w / bw;
              const isCustomSlice = Boolean(activeFlavour?.customFruitSlice);
              const h = isCustomSlice ? orb.w : bh * s;

              const style = {
                width: `${orb.w}px`,
                height: `${h}px`,
                backgroundImage: `url("${isCustomSlice ? activeFlavour.customFruitSlice : sheetUrl}")`,
                backgroundSize: isCustomSlice ? 'contain' : `${2048 * s}px ${2048 * s}px`,
                backgroundPosition: isCustomSlice ? 'center' : `${-bx * s}px ${-by * s}px`,
                backgroundRepeat: 'no-repeat',
                filter: 'drop-shadow(0 12px 20px rgba(42,30,54,0.18))',
                ...(orb.top ? { top: orb.top } : {}),
                ...(orb.bottom ? { bottom: orb.bottom } : {}),
                ...(orb.left ? { left: orb.left } : {}),
                ...(orb.right ? { right: orb.right } : {})
              };

              return (
                <div
                  key={idx}
                  ref={(el) => (orbitRefs.current[idx] = el)}
                  className="lab-orbit-fruit"
                  style={style}
                />
              );
            })}
          </div>

          {/* Details & Macros */}
          <div>
            <span className="eyebrow">Inside Every Bottle</span>
            <h2 className="section-title">{activeFlavour.title}</h2>
            <p className="section-sub">{activeFlavour.desc}</p>

            {/* Flavour Tabs */}
            <div style={{ display: 'flex', gap: '8px', margin: '18px 0', flexWrap: 'wrap' }}>
              {flavours.map((f, idx) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => switchFlavour(idx)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '999px',
                    fontSize: '13px',
                    fontWeight: 600,
                    border: '1px solid var(--border-soft)',
                    background: f.key === activeFlavour.key ? 'var(--plum)' : '#FFFFFF',
                    color: f.key === activeFlavour.key ? '#FFFFFF' : 'var(--plum)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                >
                  {f.key}
                </button>
              ))}
            </div>

            {/* Macro Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', margin: '18px 0' }}>
              {(activeFlavour.macros || []).map(([label, pct]) => (
                <div key={label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>
                    <span>{label}</span>
                    <span>{pct}% Daily Boost</span>
                  </div>
                  <div style={{ height: '8px', borderRadius: '999px', background: 'var(--cream-alt)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', borderRadius: '999px', background: 'var(--plum)', width: `${pct}%`, transition: 'width 0.5s ease' }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '18px' }}>
              {(activeFlavour.stats || []).map(([val, lbl]) => (
                <div key={lbl} style={{ background: 'var(--cream-alt)', padding: '14px', borderRadius: '16px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Baloo 2', sans-serif", fontSize: '24px', fontWeight: 800 }}>{val}</div>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--plum-soft)', textTransform: 'uppercase' }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
