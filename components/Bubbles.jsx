"use client";

import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";

export function Bubbles({
  count = 300,
  speed = 5,
  bubbleSize = 0.05,
  opacity = 0.5,
  repeat = true,
}) {
  const meshRef = useRef(null);
  const dummy = useRef(new THREE.Object3D()).current;
  const bodyColor = useRef("");

  const bubbleSpeed = useMemo(() => new Float32Array(count), [count]);
  const minSpeed = speed * 0.001;
  const maxSpeed = speed * 0.005;

  const geometry = useMemo(
    () => new THREE.SphereGeometry(bubbleSize, 16, 16),
    [bubbleSize]
  );

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        transparent: true,
        opacity,
        depthWrite: false,
      }),
    [opacity]
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    for (let i = 0; i < count; i++) {
      dummy.position.set(
        gsap.utils.random(-4, 4),
        gsap.utils.random(-4, 4),
        gsap.utils.random(-4, 4)
      );
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      bubbleSpeed[i] = gsap.utils.random(minSpeed, maxSpeed);
    }

    mesh.instanceMatrix.needsUpdate = true;
  }, [count, minSpeed, maxSpeed, bubbleSpeed, dummy]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const bg = document.body.style.backgroundColor;
    if (bg && bg !== bodyColor.current) {
      bodyColor.current = bg;
      material.color.set(bg);
    }

    const step = Math.min(delta, 0.1) * 60;

    for (let i = 0; i < count; i++) {
      mesh.getMatrixAt(i, dummy.matrix);
      dummy.position.setFromMatrixPosition(dummy.matrix);
      dummy.position.y += bubbleSpeed[i] * step;

      if (dummy.position.y > 4 && repeat) {
        dummy.position.y = -2;
        dummy.position.x = gsap.utils.random(-4, 4);
        dummy.position.z = gsap.utils.random(0, 8);
      }

      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, count]}
      geometry={geometry}
      material={material}
    />
  );
}
