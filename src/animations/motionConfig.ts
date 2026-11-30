export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: MOTION_EASE,
    },
  }),
};

export const modalBackdropTransition = {
  duration: 0.22,
  ease: MOTION_EASE,
};

export const modalSurfaceTransition = {
  duration: 0.3,
  ease: MOTION_EASE,
};
