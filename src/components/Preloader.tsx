import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MOTION_EASE } from '../animations/motionConfig';
import { profile } from '../data/profile';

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
    }, 850);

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
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: MOTION_EASE }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <span className="font-display text-4xl font-bold tracking-tight text-[#A09B99] sm:text-5xl">
              {profile.brandName}
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-[#766F69]">
              {profile.brandMessage}
            </span>
            <div className="mt-2 h-px w-40 overflow-hidden bg-[#232323]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, ease: MOTION_EASE }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#766F69] to-[#A09B99]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
