import * as THREE from 'three';

export interface InteractiveGeometryRig {
  root: THREE.Group;
  coreMesh: THREE.Mesh;
  innerRing: THREE.Mesh;
  outerRing: THREE.Mesh;
  cyanRing: THREE.Mesh;
  cageLines: THREE.LineSegments;
  update: (
    elapsed: number,
    delta: number,
    pointerX: number,
    pointerY: number,
    dragYaw: number,
    dragPitch: number,
    scrollFactor: number,
    exploded: boolean,
  ) => void;
  dispose: () => void;
}

/**
 * Builds a composite 8-part procedural cybersecurity optical sculpture.
 * Supports smooth damped exploded-layer inspection, pointer tilt, and drag-to-orbit.
 */
export function createInteractiveGeometry(isSoftwareGl: boolean): InteractiveGeometryRig {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  // 1. Primary silhouette: Faceted matte obsidian-titanium core polyhedron
  const coreGeo = new THREE.IcosahedronGeometry(1.16, 0);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x13171f,
    roughness: 0.62,
    metalness: 0.56,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.castShadow = !isSoftwareGl;
  coreMesh.receiveShadow = !isSoftwareGl;
  root.add(coreMesh);
  geometries.push(coreGeo);
  materials.push(coreMat);

  // 2. Optical smoked-glass outer shield facet
  const glassGeo = new THREE.OctahedronGeometry(1.4, 0);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b2938,
    roughness: 0.14,
    metalness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.7,
    ior: 1.55,
    thickness: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    transparent: true,
    opacity: isSoftwareGl ? 0.24 : 0.95,
    depthWrite: false,
  });
  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.renderOrder = 2;
  root.add(glassMesh);
  geometries.push(glassGeo);
  materials.push(glassMat);

  // 3. Structural wireframe security lattice cage
  const cageBaseGeo = new THREE.IcosahedronGeometry(1.56, 1);
  const cageEdgesGeo = new THREE.EdgesGeometry(cageBaseGeo, 12);
  cageBaseGeo.dispose();
  const cageMat = new THREE.LineBasicMaterial({
    color: 0x67768c,
    transparent: true,
    opacity: 0.44,
  });
  const cageLines = new THREE.LineSegments(cageEdgesGeo, cageMat);
  root.add(cageLines);
  geometries.push(cageEdgesGeo);
  materials.push(cageMat);

  // 4. Precision-machined brushed titanium equatorial collar ring
  const innerRingGeo = new THREE.TorusGeometry(1.9, 0.048, 18, 72);
  const innerRingMat = new THREE.MeshPhysicalMaterial({
    color: 0xd0d9e4,
    roughness: 0.18,
    metalness: 0.94,
    clearcoat: 0.45,
  });
  const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
  innerRing.rotation.x = Math.PI * 0.42;
  root.add(innerRing);
  geometries.push(innerRingGeo);
  materials.push(innerRingMat);

  // 5. Inclined orbital gyroscope ring (dark anodized titanium)
  const outerRingGeo = new THREE.TorusGeometry(2.26, 0.028, 16, 80);
  const outerRingMat = new THREE.MeshStandardMaterial({
    color: 0x2e3746,
    roughness: 0.3,
    metalness: 0.86,
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.set(Math.PI * 0.28, Math.PI * 0.18, 0);
  root.add(outerRing);
  geometries.push(outerRingGeo);
  materials.push(outerRingMat);

  // 6. Fine optic-cyan telemetry ring
  const cyanRingGeo = new THREE.TorusGeometry(2.54, 0.015, 12, 84);
  const cyanRingMat = new THREE.MeshStandardMaterial({
    color: 0x00d9ff,
    emissive: 0x00d9ff,
    emissiveIntensity: 0.8,
    roughness: 0.24,
    metalness: 0.5,
  });
  const cyanRing = new THREE.Mesh(cyanRingGeo, cyanRingMat);
  cyanRing.rotation.set(-Math.PI * 0.34, Math.PI * 0.22, 0);
  root.add(cyanRing);
  geometries.push(cyanRingGeo);
  materials.push(cyanRingMat);

  // 7. Instanced precision node brackets on equatorial collar
  const bracketGeo = new THREE.BoxGeometry(0.115, 0.115, 0.115);
  const bracketMat = new THREE.MeshStandardMaterial({
    color: 0xa2acbc,
    roughness: 0.22,
    metalness: 0.92,
  });
  const bracketCount = 12;
  const bracketInstanced = new THREE.InstancedMesh(bracketGeo, bracketMat, bracketCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < bracketCount; i++) {
    const angle = (i / bracketCount) * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * 1.9, Math.sin(angle) * 1.9, 0);
    dummy.rotation.set(0, 0, angle);
    dummy.scale.setScalar(i % 3 === 0 ? 1.2 : 0.85);
    dummy.updateMatrix();
    bracketInstanced.setMatrixAt(i, dummy.matrix);
  }
  bracketInstanced.instanceMatrix.needsUpdate = true;
  bracketInstanced.computeBoundingSphere();
  innerRing.add(bracketInstanced);
  geometries.push(bracketGeo);
  materials.push(bracketMat);

  // 8. Signal-lime accent beacon prisms (6 cardinal anchors)
  const beaconGeo = new THREE.OctahedronGeometry(0.08, 0);
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xb7ff3c,
    emissive: 0xb7ff3c,
    emissiveIntensity: 1.45,
    roughness: 0.2,
    metalness: 0.3,
  });
  const beaconInstanced = new THREE.InstancedMesh(beaconGeo, beaconMat, 6);
  const beaconDirs: [number, number, number][] = [
    [1.64, 0, 0],
    [-1.64, 0, 0],
    [0, 1.64, 0],
    [0, -1.64, 0],
    [0, 0, 1.64],
    [0, 0, -1.64],
  ];
  beaconDirs.forEach(([x, y, z], idx) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(idx * 0.5, idx * 0.7, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    beaconInstanced.setMatrixAt(idx, dummy.matrix);
  });
  beaconInstanced.instanceMatrix.needsUpdate = true;
  beaconInstanced.computeBoundingSphere();
  cageLines.add(beaconInstanced);
  geometries.push(beaconGeo);
  materials.push(beaconMat);

  let explodeMix = 0;

  const update = (
    elapsed: number,
    delta: number,
    pointerX: number,
    pointerY: number,
    dragYaw: number,
    dragPitch: number,
    scrollFactor: number,
    exploded: boolean,
  ) => {
    const dt = Math.min(delta, 0.05);

    explodeMix = THREE.MathUtils.damp(explodeMix, exploded ? 1 : 0, 4.5, dt);

    const targetRotY = pointerX * 0.42 + dragYaw + elapsed * 0.14 + scrollFactor * 0.9;
    const targetRotX =
      -pointerY * 0.28 + dragPitch + Math.sin(elapsed * 0.36) * 0.07 + scrollFactor * 0.28;

    root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 4.5, dt);
    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, 4.5, dt);

    const targetScale = 1 - Math.min(scrollFactor, 1) * 0.12;
    const nextScale = THREE.MathUtils.damp(root.scale.x, targetScale, 5, dt);
    root.scale.setScalar(nextScale);

    // Exploded architectural inspection expansion
    glassMesh.scale.setScalar(1 + explodeMix * 0.26);
    cageLines.scale.setScalar(1 + explodeMix * 0.34);
    innerRing.scale.setScalar(1 + explodeMix * 0.16);
    outerRing.scale.setScalar(1 + explodeMix * 0.24);
    cyanRing.scale.setScalar(1 + explodeMix * 0.3);

    coreMesh.rotation.y = -elapsed * 0.2;
    coreMesh.rotation.z = elapsed * 0.1;
    glassMesh.rotation.y = elapsed * 0.16;
    innerRing.rotation.z = elapsed * 0.32;
    outerRing.rotation.z = -elapsed * 0.22;
    cyanRing.rotation.y = elapsed * 0.26;
    cageLines.rotation.y = elapsed * 0.1;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return {
    root,
    coreMesh,
    innerRing,
    outerRing,
    cyanRing,
    cageLines,
    update,
    dispose,
  };
}
