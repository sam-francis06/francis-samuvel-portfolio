import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createInteractiveGeometry } from './InteractiveGeometry';
import { createParticleNetwork } from './ParticleNetwork';

interface HeroSceneProps {
  reducedMotion: boolean;
  exploded: boolean;
}

function detectWebGLSupport(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: true };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function StaticGeometryFallback() {
  return (
    <div
      data-testid="hero-3d-fallback"
      className="relative flex h-full w-full items-center justify-end overflow-hidden pr-6 lg:pr-20"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 480 480"
        className="h-[340px] w-[340px] md:h-[520px] md:w-[520px] opacity-85"
        fill="none"
      >
        <circle cx="240" cy="240" r="196" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <circle
          cx="240"
          cy="240"
          r="148"
          stroke="rgba(0,217,255,0.32)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <polygon
          points="240,72 385,156 385,324 240,408 95,324 95,156"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
          fill="rgba(21,25,33,0.55)"
        />
        <polygon
          points="240,124 340,182 340,298 240,356 140,298 140,182"
          stroke="#B7FF3C"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          fill="rgba(14,17,22,0.72)"
        />
        <circle cx="240" cy="124" r="4" fill="#B7FF3C" />
        <circle cx="340" cy="298" r="4" fill="#00D9FF" />
        <circle cx="140" cy="298" r="4" fill="#B7FF3C" />
      </svg>
    </div>
  );
}

export default function HeroScene({ reducedMotion, exploded }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;
  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;

  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectWebGLSupport();
    if (!supported) {
      setWebglUnavailable(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090b, 0.042);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 8.2);

    // Procedural studio environment map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Warm-dusk cinema key light + cool cyber rim lighting rig
    const hemiLight = new THREE.HemisphereLight(0xd8e8ff, 0x121014, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffdfb8, 2.35);
    keyLight.position.set(5.2, 4.6, 5.4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const warmHorizonRim = new THREE.PointLight(0xd98f52, 7.2, 18, 1.45);
    warmHorizonRim.position.set(4.4, 1.6, 2.4);
    scene.add(warmHorizonRim);

    const limeRim = new THREE.PointLight(0xb7ff3c, 4.8, 16, 1.5);
    limeRim.position.set(-3.8, 2.6, 2.8);
    scene.add(limeRim);

    const cyanFill = new THREE.PointLight(0x00d9ff, 5.0, 17, 1.5);
    cyanFill.position.set(-2.4, -2.4, 3.0);
    scene.add(cyanFill);

    // Stage group centers the sculpture in the upper-middle cinema window above the bottom wordmark
    const stageGroup = new THREE.Group();
    const centerpiece = createInteractiveGeometry(isSoftwareGl);
    const network = createParticleNetwork();
    stageGroup.add(centerpiece.root);
    stageGroup.add(network.group);
    scene.add(stageGroup);

    const syncStageOffset = (w: number) => {
      if (w >= 1024) {
        stageGroup.position.set(0.0, 0.56, 0);
        stageGroup.scale.setScalar(0.84);
      } else if (w >= 768) {
        stageGroup.position.set(0.0, 0.45, 0);
        stageGroup.scale.setScalar(0.76);
      } else {
        stageGroup.position.set(0.0, 0.48, 0);
        stageGroup.scale.setScalar(0.68);
      }
    };
    syncStageOffset(width);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointer = { x: 0, y: 0 };
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let scrollFactor = 0;
    let isVisible = true;
    let disposed = false;
    let frameId = 0;

    const handlePointerDown = (event: PointerEvent) => {
      isDragging = true;
      lastDragX = event.clientX;
      lastDragY = event.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const handlePointerUp = () => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const dx = event.clientX - lastDragX;
        const dy = event.clientY - lastDragY;
        dragYaw += dx * 0.008;
        dragPitch = THREE.MathUtils.clamp(dragPitch + dy * 0.006, -0.9, 0.9);
        lastDragX = event.clientX;
        lastDragY = event.clientY;
      }
    };

    const handleScroll = () => {
      const vh = window.innerHeight || 1;
      scrollFactor = Math.min(Math.max(window.scrollY / vh, 0), 1.5);
    };

    const handleResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || 300;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      syncStageOffset(w);
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => handleResize())
        : null;
    resizeObserver?.observe(container);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 85);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    const tick = () => {
      if (disposed) return;

      const nowMs = performance.now();
      const delta = (nowMs - lastTimeMs) / 1000;
      const elapsed = (nowMs - startTimeMs) / 1000;
      lastTimeMs = nowMs;

      if (isVisible) {
        if (!reducedMotionRef.current) {
          centerpiece.update(
            elapsed,
            delta,
            pointer.x,
            pointer.y,
            dragYaw,
            dragPitch,
            scrollFactor,
            explodedRef.current,
          );
          network.update(elapsed, delta, pointer.x, pointer.y);
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            pointer.x * 0.35,
            3,
            Math.min(delta, 0.05),
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            0.1 + pointer.y * 0.24 - scrollFactor * 0.45,
            3,
            Math.min(delta, 0.05),
          );
          camera.lookAt(0, 0, 0);
        }
        renderer.render(scene, camera);
      }

      if (reducedMotionRef.current) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    renderer.render(scene, camera);
    if (!reducedMotionRef.current) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver?.disconnect();
      observer.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      centerpiece.dispose();
      network.dispose();
      envTarget.dispose();
      renderer.dispose();
      container.innerHTML = '';
    };
  }, []);

  if (webglUnavailable) {
    return <StaticGeometryFallback />;
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      className="h-full w-full"
    />
  );
}
