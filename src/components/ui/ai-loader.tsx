/*
 * From Uiverse.io by andrew-manzyk - https://uiverse.io/andrew-manzyk/young-walrus-64
 * MIT License, Copyright (c) andrew-manzyk (Andrew Manzyk)
 */

import { useId, type CSSProperties } from 'react';
import { cn } from '../../lib/utils';

export interface AiLoaderProps {
  /** Scale multiplier applied via --size (defaults to 1 = 100x100px). */
  size?: number;
  className?: string;
}

export function AiLoader({ size = 1, className }: AiLoaderProps) {
  const rawId = useId();
  const maskId = `uiverse-ai-loader-clipping-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div
      className={cn('uiverse-ai-loader', className)}
      style={size !== 1 ? ({ '--size': size } as CSSProperties) : undefined}
      aria-hidden="true"
    >
      <svg width="100" height="100" viewBox="0 0 100 100">
        <defs>
          <mask id={maskId} className="uiverse-ai-loader-clipping">
            <polygon points="0,0 100,0 100,100 0,100" fill="black" />
            <polygon points="25,25 75,25 50,75" fill="white" />
            <polygon points="50,25 75,75 25,75" fill="white" />
            <polygon points="35,35 65,35 50,65" fill="white" />
            <polygon points="35,35 65,35 50,65" fill="white" />
            <polygon points="35,35 65,35 50,65" fill="white" />
            <polygon points="35,35 65,35 50,65" fill="white" />
          </mask>
        </defs>
      </svg>
      <div
        className="uiverse-ai-loader-box"
        style={{
          mask: `url(#${maskId})`,
          WebkitMask: `url(#${maskId})`,
        }}
      />
    </div>
  );
}
