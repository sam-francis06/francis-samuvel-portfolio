import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/utils';

export interface LiquidMetalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  /** Thickness of the outer liquid metal rim in pixels. */
  rim?: number;
  /** Optional className applied to the inner button core. */
  innerClassName?: string;
  /** Base fluid shader speed multiplier. */
  speed?: number;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 a_position;
  varying vec2 v_uv;

  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision highp float;

  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      value += amp * noise(p);
      p = rot * p * 2.05;
      amp *= 0.5;
    }
    return value;
  }

  float chromeWave(vec2 p, float phaseOffset, float t) {
    vec2 q = vec2(
      fbm(p * 1.9 + vec2(t * 0.22, -t * 0.16)),
      fbm(p * 1.9 + vec2(-t * 0.18, t * 0.21) + vec2(4.7, 1.9))
    );
    vec2 r = vec2(
      fbm(p * 2.4 + 1.85 * q + vec2(1.7, 9.2) + 0.19 * t),
      fbm(p * 2.4 + 1.85 * q + vec2(8.3, 2.8) - 0.17 * t)
    );

    float warp = fbm(p * 1.6 + 1.5 * r);
    float angle = atan(p.y, p.x);
    float orbit = sin(angle * 2.0 - t * 1.15 + warp * 4.2 + phaseOffset) * 0.5 + 0.5;

    vec2 pointerDelta = p - (u_mouse - 0.5) * vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    float pointerBeam = exp(-dot(pointerDelta, pointerDelta) * 2.2) * 0.42;

    float stripes = sin((p.x * 1.5 + p.y * 0.9 + warp * 3.8 - t * 0.55 + phaseOffset) * 4.2);
    float band = smoothstep(-0.72, 0.78, stripes * 0.62 + (orbit - 0.5) * 0.95);
    float specular = pow(clamp(band + pointerBeam, 0.0, 1.0), 3.4);

    return clamp(band * 0.58 + specular * 0.78 + 0.08, 0.0, 1.0);
  }

  void main() {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (v_uv - 0.5) * vec2(aspect, 1.0);
    float t = u_time;

    // Subtle chromatic dispersion across liquid mercury ridges
    float r = chromeWave(p, 0.032, t);
    float g = chromeWave(p, 0.0, t);
    float b = chromeWave(p, -0.032, t);

    vec3 darkSteel = vec3(0.08, 0.085, 0.095);
    vec3 brightChrome = vec3(1.0, 1.0, 1.0);
    vec3 color = mix(darkSteel, brightChrome, vec3(r, g, b));

    // Boost mirror highlights along the outer bezel
    float edgeHighlight = pow(clamp(max(r, b), 0.0, 1.0), 6.0) * 0.28;
    color = clamp(color + vec3(edgeHighlight), 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Interactive Liquid Metal Button featuring a real-time WebGL flowing chrome ring,
 * mouse-reactive specular highlights, and an automatic CSS chrome fallback.
 */
export function LiquidMetalButton({
  children,
  rim = 2.5,
  className,
  innerClassName,
  speed = 0.75,
  type = 'button',
  onPointerEnter,
  onPointerLeave,
  onPointerMove,
  ...props
}: LiquidMetalButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoveredRef = useRef(false);
  const visibleRef = useRef(true);
  const targetMouseRef = useRef<[number, number]>([0.5, 0.5]);
  const mouseRef = useRef<[number, number]>([0.5, 0.5]);
  const speedPropRef = useRef(speed);
  useEffect(() => {
    speedPropRef.current = speed;
  }, [speed]);

  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = buttonRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'low-power',
    });

    if (!gl) {
      setWebglReady(false);
      return;
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setWebglReady(false);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setWebglReady(false);
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setWebglReady(false);
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resolutionLoc = gl.getUniformLocation(program, 'u_resolution');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');

    gl.useProgram(program);
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    let rafId = 0;
    let lastTimestamp = performance.now();
    let elapsedTime = 1.4;
    let currentSpeed = speedPropRef.current;

    const drawScene = () => {
      gl.uniform1f(timeLoc, elapsedTime);
      gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, mouseRef.current[0], mouseRef.current[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      drawScene();
    };

    updateSize();
    setWebglReady(true);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(container);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          visibleRef.current = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.01 },
      );
      intersectionObserver.observe(container);
    }

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      if (visibleRef.current) {
        const targetSpeed = hoveredRef.current
          ? speedPropRef.current * 2.1
          : speedPropRef.current;
        currentSpeed += (targetSpeed - currentSpeed) * 0.08;
        if (!reducedMotion) {
          elapsedTime += dt * currentSpeed;
        }

        mouseRef.current[0] += (targetMouseRef.current[0] - mouseRef.current[0]) * 0.12;
        mouseRef.current[1] += (targetMouseRef.current[1] - mouseRef.current[1]) * 0.12;

        drawScene();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, [reducedMotion]);

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    hoveredRef.current = true;
    onPointerEnter?.(event);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    hoveredRef.current = false;
    targetMouseRef.current = [0.5, 0.5];
    onPointerLeave?.(event);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      targetMouseRef.current = [
        (event.clientX - rect.left) / rect.width,
        1 - (event.clientY - rect.top) / rect.height,
      ];
    }
    onPointerMove?.(event);
  };

  return (
    <button
      ref={buttonRef}
      type={type}
      style={{ padding: rim }}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      className={cn(
        'group/liquid-metal relative isolate inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center overflow-hidden rounded-full shadow-[0_10px_28px_-8px_rgba(255,255,255,0.22),0_14px_30px_-12px_rgba(0,0,0,0.95)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-6px_rgba(255,255,255,0.34),0_18px_34px_-12px_rgba(0,0,0,0.96)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.98]',
        className,
      )}
      {...props}
    >
      {/* Animated CSS Liquid Chrome Fallback Ring */}
      <span
        aria-hidden="true"
        className="liquid-metal-fallback pointer-events-none absolute inset-0 -z-20 rounded-[inherit]"
      />

      {/* Real-time WebGL Liquid Metal Shader Ring */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 h-full w-full rounded-[inherit] transition-opacity duration-300',
          webglReady ? 'opacity-100' : 'opacity-0',
        )}
      />

      {/* Inner Dark Obsidian Core with Specular Glass Top Highlight */}
      <span
        className={cn(
          'relative z-10 inline-flex h-full w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#17171A] via-[#0B0B0D] to-[#050507] text-[#FFFFFF] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),inset_0_-1px_0_rgba(0,0,0,0.9)] transition-colors duration-300 group-hover/liquid-metal:from-[#1F1F24] group-hover/liquid-metal:via-[#101014] group-hover/liquid-metal:to-[#070709]',
          innerClassName,
        )}
      >
        {children}
      </span>
    </button>
  );
}
