import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const ISSUE_COORDS = {
  'LP-104': { pos: [-2.1, -0.7], color: 0x5ba4e6 },
  'LP-108': { pos: [0.3, 0.6], color: 0x8da4f7 },
  'LP-112': { pos: [2.2, -1.2], color: 0xf0b86c },
  'LP-115': { pos: [-1.0, 1.8], color: 0x61dca3 },
};

const STAGE_COLORS = [0xf0b86c, 0x5ba4e6, 0x8da4f7, 0x61dca3];

export default function LocalPulse3D({ issues = [], selectedId = 'LP-104' }) {
  const mountRef = useRef(null);
  const issuesRef = useRef(issues);
  const selectedRef = useRef(selectedId);

  useEffect(() => {
    issuesRef.current = issues;
    selectedRef.current = selectedId;
  }, [issues, selectedId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    let rafId = 0;

    try {
      const width = container.clientWidth || 480;
      const height = container.clientHeight || 260;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x040914);
      scene.fog = new THREE.FogExp2(0x040914, 0.065);

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
      camera.position.set(-4.2, 4.4, 5.8);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      container.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.minDistance = 4.2;
      controls.maxDistance = 12;
      controls.maxPolarAngle = Math.PI * 0.45;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.45;

      scene.add(new THREE.AmbientLight(0x284866, 1.3));
      const key = new THREE.DirectionalLight(0x61dca3, 2.0);
      key.position.set(-4, 7, 5);
      scene.add(key);

      // Sculpted Holographic Topographic Terrain Mesh
      const terrainGeo = new THREE.PlaneGeometry(11, 11, 44, 44);
      terrainGeo.rotateX(-Math.PI / 2);
      const posAttr = terrainGeo.attributes.position;
      const getHeight = (x, z) =>
        Math.sin(x * 0.55) * Math.cos(z * 0.45) * 0.48 +
        Math.sin((x + z) * 0.35) * 0.28 +
        Math.cos(x * 1.1) * Math.sin(z * 0.9) * 0.12;
      for (let i = 0; i < posAttr.count; i += 1) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        posAttr.setY(i, getHeight(x, z));
      }
      terrainGeo.computeVertexNormals();

      const terrainSolid = new THREE.Mesh(
        terrainGeo,
        new THREE.MeshStandardMaterial({
          color: 0x071522,
          roughness: 0.45,
          metalness: 0.72,
          transparent: true,
          opacity: 0.85,
        })
      );
      scene.add(terrainSolid);

      const terrainWire = new THREE.Mesh(
        terrainGeo,
        new THREE.MeshBasicMaterial({
          color: 0x3b8ea5,
          wireframe: true,
          transparent: true,
          opacity: 0.22,
        })
      );
      terrainWire.position.y = 0.015;
      scene.add(terrainWire);

      // PostGIS Issue Beacons + Expanding Radar Pulse Rings
      const beaconObjs = {};
      Object.entries(ISSUE_COORDS).forEach(([id, cfg]) => {
        const [bx, bz] = cfg.pos;
        const by = getHeight(bx, bz);
        const g = new THREE.Group();
        g.position.set(bx, by, bz);

        const stem = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.035, 1.15, 12),
          new THREE.MeshBasicMaterial({
            color: cfg.color,
            transparent: true,
            opacity: 0.85,
          })
        );
        stem.position.y = 0.58;

        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 24, 24),
          new THREE.MeshStandardMaterial({
            color: cfg.color,
            emissive: new THREE.Color(cfg.color),
            emissiveIntensity: 1.2,
            roughness: 0.12,
            metalness: 0.2,
          })
        );
        orb.position.y = 1.25;

        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.28, 0.36, 36),
          new THREE.MeshBasicMaterial({
            color: cfg.color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.08;

        const ring2 = ring.clone();
        ring2.material = ring.material.clone();

        g.add(stem, orb, ring, ring2);
        scene.add(g);
        beaconObjs[id] = { g, stem, orb, ring, ring2 };
      });

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || 480;
        const h = container.clientHeight || 260;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      const ro = new ResizeObserver(onResize);
      ro.observe(container);

      const startTime = performance.now();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = (performance.now() - startTime) * 0.001;

        const currentIssues = issuesRef.current || [];
        Object.entries(beaconObjs).forEach(([id, obj], i) => {
          const item = currentIssues.find((x) => x.id === id);
          const stageColor = STAGE_COLORS[item?.stage ?? 0] ?? 0x61dca3;
          const isSel = id === selectedRef.current;

          obj.stem.material.color.setHex(stageColor);
          obj.orb.material.color.setHex(stageColor);
          obj.orb.material.emissive.setHex(stageColor);
          obj.ring.material.color.setHex(stageColor);
          obj.ring2.material.color.setHex(stageColor);

          const pulseScale = ((t * 0.75 + i * 0.3) % 1) * (isSel ? 3.2 : 2.1) + 0.5;
          obj.ring.scale.setScalar(pulseScale);
          obj.ring.material.opacity = Math.max(0, (1 - pulseScale / 3.8) * (isSel ? 0.85 : 0.45));

          const pulse2 = ((t * 0.75 + i * 0.3 + 0.5) % 1) * (isSel ? 3.2 : 2.1) + 0.5;
          obj.ring2.scale.setScalar(pulse2);
          obj.ring2.material.opacity = Math.max(0, (1 - pulse2 / 3.8) * (isSel ? 0.65 : 0.35));

          obj.orb.position.y = 1.25 + Math.sin(t * 2.5 + i) * 0.08;
          obj.orb.scale.setScalar(isSel ? 1.32 : 0.92);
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
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch (err) {
      console.warn('LocalPulse3D fallback:', err);
      return undefined;
    }
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D topographic PostGIS civic map — drag to orbit"
    />
  );
}
