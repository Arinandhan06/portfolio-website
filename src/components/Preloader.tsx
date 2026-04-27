import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Rapidly count to 100
    const duration = 1500; // 1.5 seconds
    const interval = 20; // update every 20ms
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(nextProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        // Small delay at 100% before triggering exit
        setTimeout(onComplete, 300);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: "-100%", opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000'
      }}
    >
      
      <div style={{ zIndex: 10, textAlign: 'center' }}>
        <motion.div 
          style={{
            fontSize: '6rem',
            fontFamily: 'var(--font-display)',
            color: '#fff',
            letterSpacing: '-0.05em'
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {progress}%
        </motion.div>
        <motion.div 
          style={{
            marginTop: '1rem',
            color: '#6b7280',
            fontFamily: 'var(--font-body)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontSize: '0.875rem'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Initializing Experience
        </motion.div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '2.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '16rem',
        height: '0.25rem',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '9999px',
        overflow: 'hidden',
        zIndex: 10
      }}>
        <motion.div 
          style={{
            height: '100%',
            backgroundColor: '#fff',
            width: `${progress}%`
          }}
          layout
        />
      </div>
    </motion.div>
  );
};
