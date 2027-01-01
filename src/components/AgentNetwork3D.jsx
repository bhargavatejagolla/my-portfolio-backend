import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const NODE_LAYOUT = [
  { id: 'buyer', pos: [-2.35, 0.35, 0.55], color: 0x5ba4e6, size: 0.38 },
  { id: 'registry', pos: [-0.2, 1.35, -0.6], color: 0x8da4f7, size: 0.36 },
  { id: 'x402', pos: [0.15, -0.55, 0.85], color: 0x61dca3, size: 0.42 },
  { id: 'api', pos: [2.4, 0.35, -0.4], color: 0xf0b86c, size: 0.36 },
];

const EDGES = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [1, 2],
];

export default function AgentNetwork3D({ selectedId = 'x402', pulseTrigger = 0 }) {
  const mountRef = useRef(null);
  const selectedRef = useRef(selectedId);
  const burstRef = useRef(0);

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    if (pulseTrigger > 0) burstRef.current = 1.0;
  }, [pulseTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    let pmrem;
    let envRT;
    let rafId = 0;

    try {
      const width = container.clientWidth || 480;
      const height = container.clientHeight || 256;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x050914);

      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
      camera.position.set(0, 0.75, 7.6);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      container.appendChild(renderer.domElement);

      pmrem = new THREE.PMREMGenerator(renderer);
      envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.minDistance = 4.2;
      controls.maxDistance = 10;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.7;

      const key = new THREE.PointLight(0x8da4f7, 25, 20);
      key.position.set(-4, 4, 4);
      scene.add(key);

      const mint = new THREE.PointLight(0x61dca3, 22, 18);
      mint.position.set(4, -3, 3);
      scene.add(mint);

      // Build glass + metallic core nodes
      const nodeMeshes = {};
      NODE_LAYOUT.forEach((cfg) => {
        const g = new THREE.Group();
        g.position.set(...cfg.pos);

        const core = new THREE.Mesh(
          new THREE.SphereGeometry(cfg.size * 0.56, 32, 32),
          new THREE.MeshStandardMaterial({
            color: cfg.color,
            emissive: new THREE.Color(cfg.color),
            emissiveIntensity: 0.65,
            metalness: 0.5,
            roughness: 0.18,
          })
        );
        const shell = new THREE.Mesh(
          new THREE.SphereGeometry(cfg.size, 36, 36),
          new THREE.MeshPhysicalMaterial({
            color: 0xcbe3ff,
            roughness: 0.04,
            metalness: 0.04,
            transmission: 0.92,
            thickness: 0.75,
            ior: 1.52,
            clearcoat: 1.0,
            clearcoatRoughness: 0.03,
            transparent: true,
            opacity: 0.42,
            envMapIntensity: 2.2,
          })
        );
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(cfg.size * 1.36, 0.014, 18, 72),
          new THREE.MeshStandardMaterial({
            color: 0xd0dce8,
            metalness: 0.96,
            roughness: 0.14,
            envMapIntensity: 2.1,
          })
        );
        ring.rotation.x = Math.PI / 2.6;
        g.add(core, shell, ring);
        scene.add(g);
        nodeMeshes[cfg.id] = { g, core, ring, baseScale: 1 };
      });

      // Curved 3D fiber-optic tubes + animated settlement pulses
      const pulses = [];
      EDGES.forEach(([a, b], idx) => {
        const pA = new THREE.Vector3(...NODE_LAYOUT[a].pos);
        const pB = new THREE.Vector3(...NODE_LAYOUT[b].pos);
        const mid = pA.clone().lerp(pB, 0.5).add(new THREE.Vector3(0, idx % 2 === 0 ? 0.55 : -0.45, 0.35));
        const curve = new THREE.CatmullRomCurve3([pA, mid, pB]);

        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 36, 0.018, 10, false),
          new THREE.MeshBasicMaterial({
            color: 0x8da4f7,
            transparent: true,
            opacity: 0.38,
            blending: THREE.AdditiveBlending,
          })
        );
        scene.add(tube);

        const packet = new THREE.Mesh(
          new THREE.SphereGeometry(0.068, 16, 16),
          new THREE.MeshBasicMaterial({ color: 0x61dca3 })
        );
        scene.add(packet);
        pulses.push({ curve, packet, phase: idx * 0.23, speed: 0.32 + idx * 0.04 });
      });

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || 480;
        const h = container.clientHeight || 256;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      const ro = new ResizeObserver(onResize);
      ro.observe(container);

      const startTime = performance.now();
      let lastTime = startTime;
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const now = performance.now();
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        const t = (now - startTime) * 0.001;

        burstRef.current = Math.max(0, burstRef.current - dt * 1.4);
        const boost = 1 + burstRef.current * 2.8;

        Object.entries(nodeMeshes).forEach(([id, obj], i) => {
          const isSel = id === selectedRef.current;
          const targetS = isSel ? 1.18 + Math.sin(t * 4) * 0.04 : 0.96;
          obj.g.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.1);
          obj.ring.rotation.z = t * (0.4 + i * 0.1);
          obj.core.material.emissiveIntensity = (isSel ? 1.25 : 0.55) + burstRef.current * 0.7;
        });

        pulses.forEach((p) => {
          p.phase = (p.phase + dt * p.speed * boost) % 1;
          const pt = p.curve.getPointAt(p.phase);
          p.packet.position.copy(pt);
          p.packet.scale.setScalar(1 + burstRef.current * 0.85);
        });

        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
        controls.dispose();
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        envRT?.dispose();
        pmrem?.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch (err) {
      console.warn('AgentNetwork3D fallback:', err);
      return undefined;
    }
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D AI agent commerce network — drag to orbit"
    />
  );
}
