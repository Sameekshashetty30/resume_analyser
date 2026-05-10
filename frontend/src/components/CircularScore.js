import React from 'react';
import { motion } from 'framer-motion';

export default function CircularScore({ score, size = 160, label = 'ATS Score' }) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 75) return '#00e676';
    if (score >= 50) return '#ffab00';
    return '#ff1744';
  };

  const color = getColor();

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      position: 'relative'
    }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Background circle */}
        <circle
          cx={size / 2} cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={8}
        />
        {/* Score arc */}
        <motion.circle
          cx={size / 2} cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
        {/* Glow ring */}
        <motion.circle
          cx={size / 2} cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          opacity={0.3}
        />
      </svg>

      {/* Center content */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: size * 0.22,
            color,
            lineHeight: 1,
            filter: `drop-shadow(0 0 10px ${color}88)`,
          }}>{score}</div>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: size * 0.09,
            color: 'var(--text-secondary)',
            marginTop: 2,
          }}>/ 100</div>
        </motion.div>
      </div>

      <div style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: 12,
        color: 'var(--text-secondary)',
        letterSpacing: '1px',
        textTransform: 'uppercase',
      }}>{label}</div>
    </div>
  );
}
