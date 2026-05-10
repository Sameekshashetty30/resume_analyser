import React from 'react';
import { motion } from 'framer-motion';

export default function ScoreBar({ value, color = '#00e5ff', label, delay = 0 }) {
  const getColor = () => {
    if (color === 'auto') {
      if (value >= 75) return '#00e676';
      if (value >= 50) return '#ffab00';
      return '#ff1744';
    }
    return color;
  };

  const c = getColor();

  return (
    <div style={{ marginBottom: 4 }}>
      {label && (
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 6
        }}>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
            {label}
          </span>
          <span style={{ fontSize: 12, color: c, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            {value}%
          </span>
        </div>
      )}
      <div style={{
        height: 6,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: 100,
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${c}88, ${c})`,
            borderRadius: 100,
            boxShadow: `0 0 12px ${c}66`,
          }}
        />
      </div>
    </div>
  );
}
