import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function createBuildingWindowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#09111f';
  ctx.fillRect(0, 0, 128, 256);

  for (let y = 10; y < 248; y += 16) {
    for (let x = 10; x < 120; x += 18) {
      const lit = Math.random();
      if (lit > 0.62) {
        ctx.fillStyle = lit > 0.88 ? 'rgba(97, 220, 163, 0.72)' : 'rgba(130, 185, 240, 0.78)';
        ctx.fillRect(x, y, 10, 7);
      } else if (lit > 0.45) {
        ctx.fillStyle = 'rgba(245, 220, 175, 0.42)';
        ctx.fillRect(x, y, 10, 7);
      } else {
        ctx.fillStyle = 'rgba(20, 34, 56, 0.9)';
        ctx.fillRect(x, y, 10, 7);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const CAM_TARGETS = {
  'cam-1': { pos: [-5.8, 4.8, 5.2], target: [-1.8, 0.3, -1.2] },
  'cam-2': { pos: [5.4, 4.2, 5.0], target: [1.8, 0.4, -1.6] },
  'cam-3': { pos: [-4.8, 4.0, 6.2], target: [-0.8, 0.2, 1.8] },
  'cam-4': { pos: [6.2, 4.5, 4.2], target: [2.2, 0.3, 1.8] },
};

const TOWER_COORDS = {
  'cam-1': [-1.8, -1.2, 0x5ba4e6],
  'cam-2': [1.8, -1.6, 0xf0b86c],
  'cam-3': [-0.8, 1.8, 0x61dca3],
  'cam-4': [2.2, 1.8, 0x8da4f7],
};

export default function LaminarCity3D({ activeCamId = 'cam-1' }) {
  const mountRef = useRef(null);
  const activeCamRef = useRef(activeCamId);
  const targetGoalRef = useRef(CAM_TARGETS[activeCamId] || CAM_TARGETS['cam-1']);

  useEffect(() => {
    activeCamRef.current = activeCamId;
    targetGoalRef.current = CAM_TARGETS[activeCamId] || CAM_TARGETS['cam-1'];
  }, [activeCamId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    let rafId = 0;

    try {
      const width = container.clientWidth || 480;
      const height = container.clientHeight || 256;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x050912);
      scene.fog = new THREE.FogExp2(0x050912, 0.055);

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
      camera.position.set(-5.8, 4.8, 5.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      container.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.minDistance = 4.5;
      controls.maxDistance = 14;
      controls.maxPolarAngle = Math.PI * 0.46;
      controls.target.set(-1.8, 0.3, -1.2);

      // Lighting
      scene.add(new THREE.AmbientLight(0x284068, 1.3));
      const moon = new THREE.DirectionalLight(0xaad2ff, 2.0);
      moon.position.set(-6, 10, 5);
      scene.add(moon);
      const mintRim = new THREE.DirectionalLight(0x61dca3, 0.9);
      mintRim.position.set(7, 4, -5);
      scene.add(mintRim);

      // Wet dark architectural ground plane
      const groundGeo = new THREE.PlaneGeometry(24, 24);
      const groundMat = new THREE.MeshStandardMaterial({
        color: 0x070c16,
        roughness: 0.28,
        metalness: 0.65,
      });
      const ground = new THREE.Mesh(groundGeo, groundMat);
      ground.rotation.x = -Math.PI / 2;
      scene.add(ground);

      // Subtle glowing urban grid
      const grid = new THREE.GridHelper(22, 22, 0x1e385c, 0x0f1f36);
      grid.position.y = 0.01;
      scene.add(grid);

      // Illuminated arterial roads
      const roadMat = new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.4, metalness: 0.4 });
      const laneMat = new THREE.MeshBasicMaterial({ color: 0x5ba4e6, transparent: true, opacity: 0.42 });
      [-1.5, 1.5].forEach((offset) => {
        const roadX = new THREE.Mesh(new THREE.BoxGeometry(16, 0.02, 0.85), roadMat);
        roadX.position.set(0, 0.01, offset);
        scene.add(roadX);

        const laneX = new THREE.Mesh(new THREE.BoxGeometry(16, 0.024, 0.03), laneMat);
        laneX.position.set(0, 0.012, offset);
        scene.add(laneX);

        const roadZ = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.02, 16), roadMat);
        roadZ.position.set(offset, 0.01, 0);
        scene.add(roadZ);

        const laneZ = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.024, 16), laneMat);
        laneZ.position.set(offset, 0.012, 0);
        scene.add(laneZ);
      });

      const winTex = createBuildingWindowTexture();
      winTex.wrapS = THREE.RepeatWrapping;
      winTex.wrapT = THREE.RepeatWrapping;

      const cityBlocks = [
        [-3.4, -3.2, 1.3, 3.0, 1.2],
        [-3.2, 0.0, 1.1, 2.1, 1.4],
        [-3.4, 3.3, 1.4, 2.6, 1.3],
        [0.0, -3.4, 1.5, 3.8, 1.2],
        [0.0, 0.0, 1.3, 2.4, 1.3],
        [0.0, 3.4, 1.3, 1.9, 1.1],
        [3.4, -3.3, 1.2, 2.8, 1.3],
        [3.3, 0.0, 1.2, 1.7, 1.2],
        [3.4, 3.2, 1.4, 2.1, 1.2],
        [-5.2, -1.6, 1.2, 2.0, 1.5],
        [5.2, 1.4, 1.3, 2.4, 1.4],
      ];

      cityBlocks.forEach(([x, z, w, h, d]) => {
        const texClone = winTex.clone();
        texClone.needsUpdate = true;
        texClone.repeat.set(Math.max(1, Math.round(w)), Math.max(1, Math.round(h * 0.75)));
        const mat = new THREE.MeshStandardMaterial({
          color: 0x17263f,
          map: texClone,
          emissiveMap: texClone,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.85,
          roughness: 0.35,
          metalness: 0.55,
        });
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        mesh.position.set(x, h / 2, z);
        scene.add(mesh);

        // Roof edge light rim
        const cap = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.04, 0.05, d + 0.04),
          new THREE.MeshBasicMaterial({ color: 0x3b6ea5, transparent: true, opacity: 0.55 })
        );
        cap.position.set(x, h, z);
        scene.add(cap);
      });

      // 4 AI Camera Towers + Volumetric Scanning Cones
      const cones = {};
      const beacons = {};
      Object.entries(TOWER_COORDS).forEach(([id, [tx, tz, hex]]) => {
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.045, 1.8, 10),
          new THREE.MeshStandardMaterial({ color: 0x9aa7b8, metalness: 0.9, roughness: 0.25 })
        );
        pole.position.set(tx, 0.9, tz);
        scene.add(pole);

        const beaconMat = new THREE.MeshBasicMaterial({ color: hex });
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), beaconMat);
        beacon.position.set(tx, 1.88, tz);
        scene.add(beacon);
        beacons[id] = beacon;

        const coneGeo = new THREE.ConeGeometry(1.15, 2.1, 24, 1, true);
        const coneMat = new THREE.MeshBasicMaterial({
          color: hex,
          transparent: true,
          opacity: 0.14,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const cone = new THREE.Mesh(coneGeo, coneMat);
        cone.position.set(tx, 0.85, tz);
        scene.add(cone);
        cones[id] = cone;
      });

      // Moving 3D Vehicles with glowing headlights & taillights
      const cars = [];
      const carBodyGeo = new THREE.BoxGeometry(0.32, 0.14, 0.18);
      const carBodyMat = new THREE.MeshStandardMaterial({ color: 0xd0e2f7, metalness: 0.7, roughness: 0.25 });
      const headMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const tailMat = new THREE.MeshBasicMaterial({ color: 0xff4d6d });

      for (let i = 0; i < 12; i += 1) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(carBodyGeo, carBodyMat);
        const lightGeo = new THREE.BoxGeometry(0.04, 0.05, 0.12);
        const head = new THREE.Mesh(lightGeo, headMat);
        head.position.set(0.17, 0, 0);
        const tail = new THREE.Mesh(lightGeo, tailMat);
        tail.position.set(-0.17, 0, 0);
        g.add(body, head, tail);

        const axis = i % 2 === 0 ? 'x' : 'z';
        const lane = i % 4 < 2 ? -1.5 : 1.5;
        const dir = i % 3 === 0 ? -1 : 1;
        const speed = 1.6 + Math.random() * 1.4;
        const offset = (Math.random() - 0.5) * 14;
        g.rotation.y = axis === 'x' ? (dir === 1 ? 0 : Math.PI) : dir === 1 ? -Math.PI / 2 : Math.PI / 2;
        g.position.set(axis === 'x' ? offset : lane + (dir * 0.2), 0.09, axis === 'z' ? offset : lane + (dir * 0.2));
        scene.add(g);
        cars.push({ g, axis, dir, speed });
      }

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

      let userDragging = false;
      controls.addEventListener('start', () => {
        userDragging = true;
      });
      controls.addEventListener('end', () => {
        setTimeout(() => {
          userDragging = false;
        }, 1200);
      });

      const startTime = performance.now();
      let lastTime = startTime;
      const tmpPos = new THREE.Vector3();
      const tmpTgt = new THREE.Vector3();

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const now = performance.now();
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        const t = (now - startTime) * 0.001;

        // Animate traffic
        cars.forEach((c) => {
          c.g.position[c.axis] += c.dir * c.speed * dt;
          if (c.g.position[c.axis] > 7.5) c.g.position[c.axis] = -7.5;
          if (c.g.position[c.axis] < -7.5) c.g.position[c.axis] = 7.5;
        });

        // Highlight active camera cone
        Object.entries(cones).forEach(([id, cone]) => {
          const isActive = id === activeCamRef.current;
          cone.material.opacity = isActive ? 0.28 + Math.sin(t * 4) * 0.06 : 0.07;
          beacons[id].scale.setScalar(isActive ? 1.25 + Math.sin(t * 5) * 0.14 : 0.85);
        });

        // Smooth camera glide when switching camera nodes
        const goal = targetGoalRef.current;
        if (goal && !userDragging) {
          tmpPos.set(...goal.pos);
          tmpTgt.set(...goal.target);
          camera.position.lerp(tmpPos, 0.04);
          controls.target.lerp(tmpTgt, 0.05);
        }

        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
        controls.dispose();
        winTex.dispose();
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
      console.warn('LaminarCity3D fallback:', err);
      return undefined;
    }
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D miniature smart city diorama — drag to orbit"
    />
  );
}
