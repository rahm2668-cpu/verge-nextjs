'use client';

import { LazyMotion, MotionConfig, domMax } from 'framer-motion';
import type { ReactNode } from 'react';

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transition={{ type: 'spring', duration: 0.35, bounce: 0 }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
