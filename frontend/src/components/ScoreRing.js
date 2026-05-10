import React from 'react';
import { motion } from 'framer-motion';

export default function ScoreRing({ score, size = 160 }) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = circumference;
  const strokeOffset = circumference - (score / 100) * circumference;

  const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#f43f5e';
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Work';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={10} />
          <motion.circle
            cx={size/2} cy={size/2} r={radius}
            fill="none" stroke={color} strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={strokeDash}
            initial={{ strokeDashoffset: strokeDash }}
            animate={{ strokeDashoffset: strokeOffset }}
            transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 }}
            filter={`drop-shadow(0 0 8px ${color}60)`}
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            style={{ fontFamily: 'var(--font-display)', fontSize: size * 0.22, fontWeight: 800, color, lineHeight: 1 }}
          >{score}</motion.div>
          <div style={{ fontSize: size * 0.1, color: 'var(--text-muted)', fontWeight: 500 }}>/100</div>
        </div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        <span className={`pill pill-${score >= 80 ? 'emerald' : score >= 60 ? 'amber' : 'rose'}`}>
          {label}
        </span>
      </motion.div>
    </div>
  );
}
