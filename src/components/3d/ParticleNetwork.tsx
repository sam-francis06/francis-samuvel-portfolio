import * as THREE from 'three';

export interface ParticleNetworkRig {
  group: THREE.Group;
  update: (elapsed: number, delta: number, pointerX: number, pointerY: number) => void;
  dispose: () => void;
}

/**
 * Deterministic PRNG so the 3D constellation layout is consistent across renders.
 */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Creates a performant instanced 3D network sphere and connected cryptographic lattice.
 */
export function createParticleNetwork(): ParticleNetworkRig {
  const group = new THREE.Group();
  const rand = seededRandom(4042027);

  const nodeCount = 54;
  const positions: THREE.Vector3[] = [];

  for (let i = 0; i < nodeCount; i++) {
    // Fibonacci-ish spherical shell distribution with radial variation
    const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = 2.85 + rand() * 1.45;

    positions.push(
      new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.88,
        radius * Math.sin(phi) * Math.sin(theta),
      ),
    );
  }

  // Instanced nodes (single draw call)
  const nodeGeo = new THREE.SphereGeometry(0.036, 10, 10);
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.25,
    metalness: 0.5,
  });
  const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
  const dummy = new THREE.Object3D();
  const limeColor = new THREE.Color(0xb7ff3c);
  const cyanColor = new THREE.Color(0x00d9ff);
  const neutralColor = new THREE.Color(0x9298a2);

  for (let i = 0; i < nodeCount; i++) {
    const p = positions[i];
    dummy.position.copy(p);
    dummy.scale.setScalar(i % 7 === 0 ? 1.45 : 0.85 + rand() * 0.35);
    dummy.updateMatrix();
    instancedNodes.setMatrixAt(i, dummy.matrix);
    instancedNodes.setColorAt(
      i,
      i % 9 === 0 ? limeColor : i % 5 === 0 ? cyanColor : neutralColor,
    );
  }
  instancedNodes.instanceMatrix.needsUpdate = true;
  if (instancedNodes.instanceColor) {
    instancedNodes.instanceColor.needsUpdate = true;
  }
  instancedNodes.computeBoundingSphere();
  group.add(instancedNodes);

  // Connected constellation edges (single LineSegments draw call)
  const segmentCoords: number[] = [];
  const maxDist = 2.05;

  for (let i = 0; i < nodeCount; i++) {
    let links = 0;
    for (let j = i + 1; j < nodeCount; j++) {
      if (links >= 3) break;
      const dist = positions[i].distanceTo(positions[j]);
      if (dist < maxDist) {
        segmentCoords.push(
          positions[i].x,
          positions[i].y,
          positions[i].z,
          positions[j].x,
          positions[j].y,
          positions[j].z,
        );
        links++;
      }
    }
  }

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(segmentCoords, 3),
  );
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x3b485a,
    transparent: true,
    opacity: 0.38,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  group.add(lines);

  const update = (elapsed: number, delta: number, pointerX: number, pointerY: number) => {
    const dt = Math.min(delta, 0.05);
    const targetY = -elapsed * 0.06 - pointerX * 0.18;
    const targetX = pointerY * 0.14 + Math.cos(elapsed * 0.25) * 0.05;
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 3, dt);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 3, dt);
  };

  const dispose = () => {
    nodeGeo.dispose();
    nodeMat.dispose();
    lineGeo.dispose();
    lineMat.dispose();
  };

  return { group, update, dispose };
}
