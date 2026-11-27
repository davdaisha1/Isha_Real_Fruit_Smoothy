'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { SHEETS, BOXES, PIECES_MAP, DEFAULT_FLAVOURS } from '../lib/constants';

export default function HeroSlider() {
  const { flavours, activeFlavourIdx, switchFlavour } = useStore();
  const safeFlavours = Array.isArray(flavours) && flavours.length > 0 ? flavours : DEFAULT_FLAVOURS;
  const currentFlv = safeFlavours[activeFlavourIdx] || safeFlavours[0] || DEFAULT_FLAVOURS[0];
  const sk = currentFlv?.key || 'Berry';

  const [unit, setUnit] = useState(1);
  const [fy, setFy] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw <= 820 || vh > vw;
      const u = isMobile ? Math.min(vw / 640, (vh - 200) / 620) : Math.min(vw / 1440, vh / 900);
      setUnit(u);
      setFy(isMobile ? 8 : 0);
      document.documentElement.style.setProperty('--u', `${u}px`);
      document.documentElement.style.setProperty('--fy', `${isMobile ? 8 : 0}px`);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto rotate flavours every 4 seconds
  useEffect(() => {
    if (safeFlavours.length <= 1) return;
    const interval = setInterval(() => {
      switchFlavour((activeFlavourIdx + 1) % safeFlavours.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [activeFlavourIdx, switchFlavour, safeFlavours.length]);

  const baseKey = currentFlv.baseFlavour || (BOXES[sk] ? sk : 'Berry');
  const bottleMeta = PIECES_MAP[sk]?.bottle || PIECES_MAP[baseKey]?.bottle || PIECES_MAP.Berry.bottle;
  const fruitItems = PIECES_MAP[sk]?.items || PIECES_MAP[baseKey]?.items || PIECES_MAP.Berry.items;
  const currentBoxes = BOXES[sk] || BOXES[baseKey] || BOXES.Berry;
  const currentSheet = currentFlv.customSheet || SHEETS[sk] || SHEETS[baseKey] || SHEETS.Berry;
  const [bx, by, bw, bh] = currentBoxes?.[0] || BOXES.Berry[0];
  const bottleScale = bottleMeta?.w && bw ? bottleMeta.w / bw : 0.6;

  return (
    <section
      id="hero-stage"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '600px',
        background: currentFlv.bg,
        overflow: 'hidden',
        userSelect: 'none',
        transition: 'background 0.5s ease'
      }}
    >
      <div style={{
        position: 'absolute',
        width: `${1440 * unit}px`,
        height: `${900 * unit}px`,
        left: `calc(50% - ${720 * unit}px)`,
        top: `calc(50% - ${450 * unit}px + ${fy}px)`,
        pointerEvents: 'none'
      }}>
        {/* Background Flavour Word */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: `${140 * unit}px`,
          transform: 'translateX(-50%)',
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: `${280 * unit}px`,
          lineHeight: 1,
          color: '#FFFFFF',
          whiteSpace: 'nowrap',
          opacity: 0.95
        }}>
          {currentFlv.key}
        </div>

        {/* Floor Shadow */}
        <div style={{
          position: 'absolute',
          left: `${720 * unit}px`,
          top: `${708 * unit}px`,
          width: `${320 * unit}px`,
          height: `${30 * unit}px`,
          borderRadius: '50%',
          background: 'radial-gradient(closest-side, rgba(60, 40, 80, 0.22), transparent)',
          transform: 'translate(-50%, -50%)',
          filter: `blur(${4 * unit}px)`
        }} />

        {/* Bottle Sprite (or Custom Bottle Image) */}
        {currentFlv.customSheet && !currentFlv.customSheet.startsWith('http') && currentFlv.customSheet.length > 50 ? (
          <div style={{
            position: 'absolute',
            left: `${bottleMeta.x * unit}px`,
            top: `${bottleMeta.y * unit}px`,
            width: `${bottleMeta.w * unit}px`,
            height: `${bh * bottleScale * unit}px`,
            backgroundImage: `url("${currentFlv.customSheet}")`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'drop-shadow(0 20px 30px rgba(42,30,54,0.22))'
          }} />
        ) : (
          <div style={{
            position: 'absolute',
            left: `${bottleMeta.x * unit}px`,
            top: `${bottleMeta.y * unit}px`,
            width: `${bottleMeta.w * unit}px`,
            height: `${bh * bottleScale * unit}px`,
            backgroundImage: `url("${currentSheet}")`,
            backgroundSize: `${2048 * bottleScale * unit}px ${2048 * bottleScale * unit}px`,
            backgroundPosition: `${-bx * bottleScale * unit}px ${-by * bottleScale * unit}px`,
            backgroundRepeat: 'no-repeat',
            filter: 'drop-shadow(0 20px 30px rgba(42,30,54,0.18))'
          }} />
        )}

        {/* Floating Fruit Sprites (Custom Fruit Slice or 3D Physics Cuts) */}
        {fruitItems.map((item, idx) => {
          const [ibx, iby, ibw, ibh] = currentBoxes[item.item] || currentBoxes[1];
          const iscale = item.w / ibw;
          const isCustomSlice = Boolean(currentFlv.customFruitSlice);

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: `${item.x * unit}px`,
                top: `${item.y * unit}px`,
                width: `${item.w * unit}px`,
                height: isCustomSlice ? `${item.w * unit}px` : `${ibh * iscale * unit}px`,
                transform: item.mirror ? 'scaleX(-1)' : 'none',
                filter: item.corner ? `blur(${9 * unit}px)` : 'drop-shadow(0 14px 20px rgba(42,30,54,0.12))'
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url("${isCustomSlice ? currentFlv.customFruitSlice : currentSheet}")`,
                  backgroundSize: isCustomSlice ? 'contain' : `${2048 * iscale * unit}px ${2048 * iscale * unit}px`,
                  backgroundPosition: isCustomSlice ? 'center' : `${-ibx * iscale * unit}px ${-iby * iscale * unit}px`,
                  backgroundRepeat: 'no-repeat',
                  animation: `fruitBob 4s ease-in-out infinite alternate`,
                  animationDelay: `${idx * 0.4}s`
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Bottom Controls Bar */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0,
        bottom: '36px',
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(18px, 3.2vw, 46px)',
        pointerEvents: 'none'
      }}>
        <button
          type="button"
          onClick={() => switchFlavour(activeFlavourIdx - 1)}
          aria-label="Previous flavour"
          style={{
            pointerEvents: 'auto',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            fontSize: '20px',
            cursor: 'pointer'
          }}
        >
          ←
        </button>

        <a
          href="#shop"
          style={{
            pointerEvents: 'auto',
            fontSize: '15px',
            fontWeight: 700,
            letterSpacing: '0.2em',
            color: '#FFFFFF',
            padding: '13px 34px',
            borderRadius: '999px',
            background: 'rgba(255, 255, 255, 0.22)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.45)',
            textDecoration: 'none'
          }}
        >
          SHOP NOW
        </a>

        <button
          type="button"
          onClick={() => switchFlavour(activeFlavourIdx + 1)}
          aria-label="Next flavour"
          style={{
            pointerEvents: 'auto',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            fontSize: '20px',
            cursor: 'pointer'
          }}
        >
          →
        </button>
      </div>
    </section>
  );
}
