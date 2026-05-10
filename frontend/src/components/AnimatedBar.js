import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBar({ value, color = 'var(--gradient-primary)', delay = 0, height = 8 }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value), delay * 1000 + 200);
    return () => clearTimeout(t);
  }, [value, delay]);

  return (
    <div className="progress-track" style={{ height }}>
      <motion.div
        className="progress-fill"
        style={{ background: color, height: '100%' }}
        initial={{ width: 0 }}
        animate={{ width: `${width}%` }}
        transition={{ duration: 1.2, delay, ease: [0.34, 1.56, 0.64, 1] }}
      />
    </div>
  );
}
