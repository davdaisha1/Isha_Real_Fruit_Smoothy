'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { SHEETS, BOXES } from '../lib/constants';

const POSITIONS = [
  { top: '14%', left: '3%', item: 1, w: 86, speed: 0.24, rot: 0.14 },
  { top: '32%', right: '3.5%', item: 2, w: 94, speed: -0.28, rot: -0.16 },
  { top: '52%', left: '4%', item: 3, w: 90, speed: 0.26, rot: 0.15 },
  { top: '70%', right: '4%', item: 1, w: 82, speed: -0.22, rot: -0.13 },
  { top: '88%', left: '3.5%', item: 2, w: 88, speed: 0.2, rot: 0.12 }
];

export default function ScrollFruitLayer() {
  const { activeFlavour } = useStore();
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);
  const fruitRefs = useRef([]);

  const sk = activeFlavour?.key || 'Berry';
  const baseKey = activeFlavour?.baseFlavour || (BOXES[sk] ? sk : 'Berry');
  const sheetUrl = activeFlavour?.customSheet || SHEETS[sk] || SHEETS[baseKey] || SHEETS.Berry;
  const boxes = BOXES[sk] || BOXES[baseKey] || BOXES.Berry;

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          const vh = window.innerHeight;

          setIsVisible(y > vh * 0.42);

          POSITIONS.forEach((pos, idx) => {
            const el = fruitRefs.current[idx];
            if (el) {
              const dy = ((y - vh) * pos.speed) % 240;
              const rotDeg = y * pos.rot;
              el.style.transform = `translate3d(0, ${dy}px, 0) rotate(${rotDeg}deg)`;
            }
          });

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
    <div
      ref={containerRef}
      className={`scroll-fruit-layer ${isVisible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      {POSITIONS.map((pos, idx) => {
        const box = boxes[pos.item] || boxes[1];
        const [bx, by, bw, bh] = box;
        const s = pos.w / bw;
        const isCustomSlice = Boolean(activeFlavour?.customFruitSlice);
        const height = isCustomSlice ? pos.w : bh * s;

        const posStyle = {
          top: pos.top,
          width: `${pos.w}px`,
          height: `${height}px`,
          backgroundImage: `url("${isCustomSlice ? activeFlavour.customFruitSlice : sheetUrl}")`,
          backgroundSize: isCustomSlice ? 'contain' : `${2048 * s}px ${2048 * s}px`,
          backgroundPosition: isCustomSlice ? 'center' : `${-bx * s}px ${-by * s}px`,
          ...(pos.left ? { left: pos.left } : { right: pos.right })
        };

        return (
          <div
            key={idx}
            ref={(el) => (fruitRefs.current[idx] = el)}
            className="scroll-sprite-fruit"
            style={posStyle}
          />
        );
      })}
    </div>
  );
}
