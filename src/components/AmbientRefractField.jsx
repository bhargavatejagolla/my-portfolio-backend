import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Clean 3D Kinetic Monolith Wave (NO lines, NO photon tubes, NO wireframe lattice!)
 * - Hero & VelocityMarquee remain 100% pure dark obsidian (#05070B).
 * - Strictly keyed off actual pixel scrollY past Hero + Marquee (never URL hash).
 * - Runs smoothly on laptop/battery GPUs with graceful WebGL fallback.
 */
export default function AmbientRefractField() {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let rafId = 0;

    try {
      const width = window.innerWidth;
      const height = window.innerHeight;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x04060b, 0.036);

      const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
      camera.position.set(0, 3.0, 12.8);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'default',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      container.appendChild(renderer.domElement);

      // Rich multi-directional lighting (zero heavy PMREM offscreen pass needed!)
      scene.add(new THREE.AmbientLight(0x1f365c, 1.5));

      const key = new THREE.DirectionalLight(0xeef6ff, 2.8);
      key.position.set(-8, 12, 10);
      scene.add(key);

      const blueRim = new THREE.DirectionalLight(0x5ba4e6, 3.6);
      blueRim.position.set(10, 5, -4);
      scene.add(blueRim);

      const mintSweep = new THREE.PointLight(0x61dca3, 38, 32, 1.5);
      mintSweep.position.set(-6, 3.5, 2);
      scene.add(mintSweep);

      const sapphireSweep = new THREE.PointLight(0x4b89dc, 44, 36, 1.4);
      sapphireSweep.position.set(6, 1.5, -3);
      scene.add(sapphireSweep);

      // ── 1. Kinetic 3D Sculptural Wave Field (Single InstancedMesh = 1 draw call!) ──
      const cols = 20;
      const rows = 12;
      const total = cols * rows;
      const spacingX = 1.48;
      const spacingZ = 1.38;

      const tileGeo = new THREE.BoxGeometry(1.0, 0.24, 0.98);
      const tileMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.78,
        roughness: 0.26,
      });

      const field = new THREE.InstancedMesh(tileGeo, tileMat, total);
      const dummy = new THREE.Object3D();
      const baseCoords = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          baseCoords.push({
            x: (c - (cols - 1) / 2) * spacingX,
            z: (r - (rows - 1) / 2) * spacingZ - 3.2,
          });
        }
      }
      field.position.y = -2.0;
      field.rotation.x = 0.24;
      scene.add(field);

      // Handle WebGL context loss gracefully
      const onContextLost = (e) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

      const targetPtr = { x: 0, y: 0 };
      const smoothPtr = { x: 0, y: 0 };
      let targetScroll = 0;
      let smoothScroll = 0;

      const onMove = (e) => {
        targetPtr.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
        targetPtr.y = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      };
      const onScroll = () => {
        const maxS = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        targetScroll = Math.min(1, Math.max(0, window.scrollY / maxS));
      };
      const onResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
      onScroll();

      const clock = new THREE.Clock();
      const tintColor = new THREE.Color();

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        // Skip GPU render while completely hidden behind Hero!
        const projectsEl = document.getElementById('projects');
        const revealStart = projectsEl ? projectsEl.offsetTop - window.innerHeight * 0.65 : window.innerHeight * 0.85;
        const fadeRange = window.innerHeight * 0.35;
        const rawY = window.scrollY;
        const fade = Math.min(1, Math.max(0, (rawY - revealStart) / Math.max(fadeRange, 1)));
        container.style.opacity = fade.toFixed(3);
        if (fade <= 0.005) return;

        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;

        smoothPtr.x += (targetPtr.x - smoothPtr.x) * 0.06;
        smoothPtr.y += (targetPtr.y - smoothPtr.y) * 0.06;
        smoothScroll += (targetScroll - smoothScroll) * 0.06;

        const ptrWX = smoothPtr.x * 9.5;
        const ptrWZ = -smoothPtr.y * 5.0 - 3.0;

        for (let i = 0; i < total; i += 1) {
          const { x, z } = baseCoords[i];
          const w1 = Math.sin(x * 0.44 + t * 1.05 + smoothScroll * 5.0) * 0.72;
          const w2 = Math.cos(z * 0.5 - t * 0.75 + smoothScroll * 3.0) * 0.56;
          const diag = Math.sin((x + z) * 0.3 + t * 0.65) * 0.42;

          const dist = Math.hypot(x - ptrWX, z - ptrWZ);
          const ripple = Math.exp(-dist * dist * 0.12) * Math.cos(dist * 1.4 - t * 4.8) * 1.0;

          const y = w1 + w2 + diag + ripple;
          dummy.position.set(x, y, z);
          dummy.rotation.set(
            Math.cos(z * 0.5 - t * 0.75) * 0.22 + ripple * 0.16,
            0,
            -Math.cos(x * 0.44 + t * 1.05) * 0.24 - ripple * 0.16
          );
          dummy.scale.set(1, 1 + Math.max(0, y) * 0.5, 1);
          dummy.updateMatrix();
          field.setMatrixAt(i, dummy.matrix);

          // Rich dark-navy trough → crisp sapphire/steel crest (unmistakably visible, zero washout!)
          const hNorm = Math.min(1, Math.max(0, (y + 1.4) / 3.2));
          tintColor.setHSL(0.58 - hNorm * 0.07, 0.52, 0.09 + hNorm * 0.2);
          field.setColorAt(i, tintColor);
        }
        field.instanceMatrix.needsUpdate = true;
        if (field.instanceColor) field.instanceColor.needsUpdate = true;

        mintSweep.position.x = Math.sin(t * 0.48) * 11;
        mintSweep.position.z = Math.cos(t * 0.38) * 5 - 3;
        sapphireSweep.position.x = -Math.sin(t * 0.32) * 12;

        camera.position.x = Math.sin(smoothScroll * Math.PI * 1.6) * 2.2 + smoothPtr.x * 1.0;
        camera.position.y = 3.0 - Math.sin(smoothScroll * Math.PI) * 1.1 + smoothPtr.y * 0.65;
        camera.position.z = 12.8 - smoothScroll * 2.0;
        camera.lookAt(smoothPtr.x * 0.5, -0.35, -3.8);
        camera.rotation.z = Math.sin(smoothScroll * Math.PI * 2) * 0.1;

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch (err) {
      console.warn('AmbientRefractField fallback:', err);
      setWebglFailed(true);
      return undefined;
    }
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_75%_55%_at_50%_75%,rgba(36,78,138,0.22),rgba(4,6,11,0.98)_75%)]"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(91,164,230,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(91,164,230,0.22) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            transform: 'perspective(600px) rotateX(45deg) translateY(15%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-200"
      style={{ opacity: 0 }}
    />
  );
}
