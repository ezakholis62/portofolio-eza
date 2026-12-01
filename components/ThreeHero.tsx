'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSite } from '@/lib/site';

const COLORS = {
  dark: { dot: 0xd7ff4a, wire: 0x9dffcf, ring: 0x6d7d5a },
  light: { dot: 0xe5431f, wire: 0x2b5f4c, ring: 0xc9a99a },
};

export default function ThreeHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const materialsRef = useRef<{
    dot?: THREE.PointsMaterial;
    wire?: THREE.MeshBasicMaterial;
    ring?: THREE.MeshBasicMaterial;
  }>({});
  const { theme } = useSite();
  const themeRef = useRef(theme);

  // keep material colours in sync with the active theme
  useEffect(() => {
    themeRef.current = theme;
    const palette = COLORS[theme];
    materialsRef.current.dot?.color.setHex(palette.dot);
    materialsRef.current.wire?.color.setHex(palette.wire);
    materialsRef.current.ring?.color.setHex(palette.ring);
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const holder = canvas.parentElement;
    if (!holder) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const palette = COLORS[themeRef.current];

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
    camera.position.set(0, 0, 5.4);

    // ---- particle shell
    const count = window.innerWidth < 760 ? 900 : 1700;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 2.05 + (Math.random() - 0.5) * 0.34;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const dotGeometry = new THREE.BufferGeometry();
    dotGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const dotMaterial = new THREE.PointsMaterial({
      size: 0.021,
      color: palette.dot,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });
    materialsRef.current.dot = dotMaterial;
    const dots = new THREE.Points(dotGeometry, dotMaterial);
    scene.add(dots);

    // ---- wireframe core
    const wireGeometry = new THREE.IcosahedronGeometry(1.42, 1);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: palette.wire,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    materialsRef.current.wire = wireMaterial;
    const wire = new THREE.Mesh(wireGeometry, wireMaterial);
    scene.add(wire);

    // ---- orbit rings
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: palette.ring,
      transparent: true,
      opacity: 0.45,
    });
    materialsRef.current.ring = ringMaterial;
    const ringGeometry = new THREE.TorusGeometry(2.5, 0.0035, 6, 180);
    const ringA = new THREE.Mesh(ringGeometry, ringMaterial);
    ringA.rotation.set(Math.PI / 2.6, 0.4, 0);
    const ringB = new THREE.Mesh(ringGeometry, ringMaterial);
    ringB.rotation.set(Math.PI / 1.9, -0.7, 0.5);
    ringB.scale.setScalar(0.86);
    scene.add(ringA, ringB);

    const pointer = { x: 0, y: 0 };

    const resize = () => {
      const width = holder.clientWidth || 1;
      const height = holder.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(holder);

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frame = 0;
    const start = performance.now();

    const render = () => {
      const time = (performance.now() - start) / 1000;
      dots.rotation.y = time * 0.055;
      dots.rotation.x = Math.sin(time * 0.16) * 0.1;
      wire.rotation.y = -time * 0.14;
      wire.rotation.z = time * 0.05;
      ringA.rotation.z = time * 0.12;
      ringB.rotation.z = -time * 0.09;

      camera.position.x += (pointer.x * 0.55 - camera.position.x) * 0.045;
      camera.position.y += (-pointer.y * 0.42 - camera.position.y) * 0.045;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };

    if (reduceMotion) {
      renderer.render(scene, camera);
    } else {
      frame = window.requestAnimationFrame(render);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      dotGeometry.dispose();
      dotMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
      materialsRef.current = {};
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
