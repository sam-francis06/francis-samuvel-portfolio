/*
 * Uses AI Loader adapted from Uiverse.io by andrew-manzyk - https://uiverse.io/andrew-manzyk/young-walrus-64
 * MIT License, Copyright (c) andrew-manzyk (Andrew Manzyk)
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MOTION_EASE } from '../animations/motionConfig';
import { AiLoader } from './ui/ai-loader';

interface PreloaderProps {
  skip: boolean;
  onComplete: () => void;
}

export default function Preloader({ skip, onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(!skip);

  useEffect(() => {
    if (skip) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1350);

    return () => window.clearTimeout(timer);
  }, [skip, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-testid="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: MOTION_EASE },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#000000] px-6"
          aria-label="Loading Francis Samuvel portfolio"
          role="status"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: MOTION_EASE }}
            className="flex flex-col items-center justify-center"
          >
            <AiLoader />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
