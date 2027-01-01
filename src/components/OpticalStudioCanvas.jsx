import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Cinema-Grade PBR Three.js Optical Studio Backdrop
 * - Real PMREM RoomEnvironment studio reflections (no flat plastic look!)
 * - Machined anodized-titanium LatheGeometry lens barrel & bevel rings
 * - Physical refractive glass lenses (transmission, IOR 1.52, clearcoat)
 * - 8-blade articulated optical aperture iris that breathes & opens on scroll
 * - Volumetric GLSL god-ray studio light shafts & circular bokeh dust
 * - Smooth spring camera parallax + Z-depth lens explosion on scroll
 * - Preserves 60fps performance & graceful WebGL / reduced-motion fallback
 */
export default function OpticalStudioCanvas({ pointerRef, scrollProgressRef, className = '' }) {
  const containerRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setFallback(true);
      return undefined;
    }

    let renderer;
    let scene;
    let camera;
    let pmrem;
    let envRT;
    let rafId = 0;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      scene = new THREE.Scene();

      camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, 0.08, 9.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.appendChild(renderer.domElement);

      // Realistic studio softbox reflections via PMREM + RoomEnvironment
      pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;

      // Balanced three-point cinema lighting matching the felt character's wool suit
      const keyLight = new THREE.DirectionalLight(0xf6f8fc, 2.8);
      keyLight.position.set(-5, 6, 7);
      scene.add(keyLight);

      const coolRim = new THREE.DirectionalLight(0x5ba4e6, 3.2);
      coolRim.position.set(6, 2.8, 1.5);
      scene.add(coolRim);

      const mintAccent = new THREE.PointLight(0x61dca3, 22, 18, 1.6);
      mintAccent.position.set(-3.2, -2.6, 3.0);
      scene.add(mintAccent);

      const warmHair = new THREE.PointLight(0xffecd2, 10, 14, 1.8);
      warmHair.position.set(0.8, 4.2, 2.5);
      scene.add(warmHair);

      // Shared PBR Materials
      const darkTitaniumMat = new THREE.MeshStandardMaterial({
        color: 0x161d29,
        metalness: 0.94,
        roughness: 0.24,
        envMapIntensity: 1.45,
      });

      const brushedSilverMat = new THREE.MeshStandardMaterial({
        color: 0xb7c4d6,
        metalness: 0.96,
        roughness: 0.16,
        envMapIntensity: 1.8,
      });

      const opticalBlueMetalMat = new THREE.MeshStandardMaterial({
        color: 0x2c5685,
        metalness: 0.88,
        roughness: 0.2,
        envMapIntensity: 1.6,
      });

      const glassLensMat = new THREE.MeshPhysicalMaterial({
        color: 0xcbe3ff,
        roughness: 0.04,
        metalness: 0.02,
        transmission: 0.9,
        thickness: 1.4,
        ior: 1.52,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        attenuationColor: new THREE.Color(0x5ba4e6),
        attenuationDistance: 4.5,
        envMapIntensity: 2.1,
        transparent: true,
        opacity: 0.58,
      });

      const assembly = new THREE.Group();
      const applyResponsiveOffset = (w) => {
        if (w >= 1280) {
          assembly.position.set(2.55, -0.14, 0);
          assembly.scale.setScalar(0.92);
          container.style.opacity = '1';
        } else if (w >= 1024) {
          assembly.position.set(2.15, -0.14, 0);
          assembly.scale.setScalar(0.84);
          container.style.opacity = '1';
        } else {
          // On mobile keep rings strictly subtle so Hero copy & CTAs stay 100% razor legible!
          assembly.position.set(0, -1.95, -2.0);
          assembly.scale.setScalar(0.68);
          container.style.opacity = '0.38';
        }
      };
      applyResponsiveOffset(width);
      scene.add(assembly);

      // Helper: create a beveled machined lens ring via LatheGeometry
      const createBeveledRing = (innerR, outerR, depth, material, segments = 128) => {
        const bevel = Math.min((outerR - innerR) * 0.2, depth * 0.25);
        const pts = [
          new THREE.Vector2(innerR, -depth / 2 + bevel),
          new THREE.Vector2(innerR + bevel, -depth / 2),
          new THREE.Vector2(outerR - bevel, -depth / 2),
          new THREE.Vector2(outerR, -depth / 2 + bevel),
          new THREE.Vector2(outerR, depth / 2 - bevel),
          new THREE.Vector2(outerR - bevel, depth / 2),
          new THREE.Vector2(innerR + bevel, depth / 2),
          new THREE.Vector2(innerR, depth / 2 - bevel),
          new THREE.Vector2(innerR, -depth / 2 + bevel),
        ];
        const geo = new THREE.LatheGeometry(pts, segments);
        geo.rotateX(Math.PI / 2);
        return new THREE.Mesh(geo, material);
      };

      // Layer 1 — Heavy Machined Outer Lens Barrel (depth-back)
      const outerBarrelGroup = new THREE.Group();
      const outerBarrel = createBeveledRing(2.68, 2.94, 0.36, darkTitaniumMat, 128);
      const outerChromeLip = createBeveledRing(2.66, 2.72, 0.4, brushedSilverMat, 128);
      outerBarrelGroup.add(outerBarrel, outerChromeLip);

      // Subtle flush knurled grip ridges (recessed cleanly inside outer Leica-style bezel)
      const gripGeo = new THREE.BoxGeometry(0.026, 0.036, 0.24);
      const gripCount = 96;
      const grips = new THREE.InstancedMesh(gripGeo, darkTitaniumMat, gripCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < gripCount; i += 1) {
        const a = (i / gripCount) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * 2.91, Math.sin(a) * 2.91, 0);
        dummy.rotation.set(0, 0, a - Math.PI / 2);
        dummy.scale.set(1, i % 8 === 0 ? 1.15 : 0.9, 1);
        dummy.updateMatrix();
        grips.setMatrixAt(i, dummy.matrix);
      }
      outerBarrelGroup.add(grips);

      // Precision calibrated tick marks painted on an anodized flange
      const tickGeo = new THREE.BoxGeometry(0.016, 0.16, 0.02);
      const majorTicks = new THREE.InstancedMesh(tickGeo, brushedSilverMat, 60);
      for (let i = 0; i < 60; i += 1) {
        const a = (i / 60) * Math.PI * 2;
        const isMajor = i % 5 === 0;
        dummy.position.set(Math.cos(a) * 2.52, Math.sin(a) * 2.52, 0.12);
        dummy.rotation.set(0, 0, a - Math.PI / 2);
        dummy.scale.set(isMajor ? 1.45 : 0.72, isMajor ? 1.35 : 0.65, 1);
        dummy.updateMatrix();
        majorTicks.setMatrixAt(i, dummy.matrix);
      }
      outerBarrelGroup.add(majorTicks);

      // Subtle glowing optical-blue & neural-mint vernier index dots
      const dotGeo = new THREE.SphereGeometry(0.036, 16, 16);
      const blueDot = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: 0x5ba4e6 }));
      blueDot.position.set(0, 2.52, 0.18);
      const mintDot = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: 0x61dca3 }));
      mintDot.position.set(-2.52, 0, 0.18);
      outerBarrelGroup.add(blueDot, mintDot);

      outerBarrelGroup.position.z = -1.25;
      assembly.add(outerBarrelGroup);

      // Layer 2 — Articulated 8-Blade Optical Aperture Iris (opens smoothly on scroll!)
      const irisGroup = new THREE.Group();
      irisGroup.position.z = -1.55;
      const bladeShape = new THREE.Shape();
      bladeShape.moveTo(0, 0);
      bladeShape.quadraticCurveTo(0.85, 0.18, 1.55, 0.72);
      bladeShape.quadraticCurveTo(0.75, 1.1, -0.1, 0.92);
      bladeShape.closePath();
      const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.018,
        bevelEnabled: true,
        bevelThickness: 0.005,
        bevelSize: 0.005,
        bevelSegments: 2,
      });
      const bladeMat = new THREE.MeshStandardMaterial({
        color: 0x0f1624,
        metalness: 0.85,
        roughness: 0.34,
        envMapIntensity: 1.2,
      });
      const blades = [];
      for (let i = 0; i < 8; i += 1) {
        const pivot = new THREE.Group();
        const a = (i / 8) * Math.PI * 2;
        pivot.position.set(Math.cos(a) * 2.25, Math.sin(a) * 2.25, i * 0.003);
        pivot.rotation.z = a + Math.PI * 0.72;
        const mesh = new THREE.Mesh(bladeGeo, bladeMat);
        pivot.add(mesh);
        irisGroup.add(pivot);
        blades.push({ pivot, baseAngle: a + Math.PI * 0.72 });
      }
      assembly.add(irisGroup);

      // Layer 3 — Curved Optical Glass Doublet Ring + Anodized Blue Collar
      const midGlassGroup = new THREE.Group();
      const glassArc = createBeveledRing(2.14, 2.38, 0.16, glassLensMat, 128);
      const blueCollar = createBeveledRing(2.38, 2.43, 0.11, opticalBlueMetalMat, 128);
      midGlassGroup.add(glassArc, blueCollar);
      midGlassGroup.position.z = -0.55;
      assembly.add(midGlassGroup);

      // Layer 4 — Tilted Gimbal Gyro Rings (subtle physical depth around character)
      const gimbalGroup = new THREE.Group();
      const gimbalA = createBeveledRing(3.16, 3.22, 0.06, brushedSilverMat, 140);
      gimbalA.rotation.set(0.32, 0.18, 0);
      const gimbalB = createBeveledRing(3.38, 3.41, 0.032, opticalBlueMetalMat, 140);
      gimbalB.rotation.set(-0.24, 0.42, 0.15);
      gimbalGroup.add(gimbalA, gimbalB);
      gimbalGroup.position.z = -0.9;
      assembly.add(gimbalGroup);

      // Layer 5 — Sculpted Curved Optical Glass Elements (replaces low-poly octahedrons!)
      const createGlassElement = (radius, height) => {
        const geo = new THREE.CylinderGeometry(radius, radius * 0.92, height, 48, 1, false);
        geo.rotateX(Math.PI / 2);
        return new THREE.Mesh(geo, glassLensMat);
      };
      const glassAccents = [
        { pos: [-2.85, 2.15, 0.45], r: 0.34, h: 0.14, rot: [0.4, 0.6, 0.2] },
        { pos: [3.15, -1.7, 0.6], r: 0.42, h: 0.16, rot: [-0.3, -0.5, 0.4] },
        { pos: [-2.7, -2.3, -0.2], r: 0.24, h: 0.12, rot: [0.5, 0.2, -0.3] },
      ].map((cfg) => {
        const g = new THREE.Group();
        const lens = createGlassElement(cfg.r, cfg.h);
        const bezel = createBeveledRing(cfg.r * 0.96, cfg.r * 1.07, cfg.h * 0.85, brushedSilverMat, 64);
        g.add(lens, bezel);
        g.position.set(...cfg.pos);
        g.rotation.set(...cfg.rot);
        g.userData.basePos = new THREE.Vector3(...cfg.pos);
        g.userData.baseRot = new THREE.Euler(...cfg.rot);
        assembly.add(g);
        return g;
      });

      // Volumetric GLSL Studio Light Cone / Subtle Atmospheric Shaft
      const shaftGeo = new THREE.PlaneGeometry(9.5, 9.5);
      const shaftMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform vec2 uPointer;
          varying vec2 vUv;
          void main() {
            vec2 p = vUv - vec2(0.5 + uPointer.x * 0.04, 0.52 + uPointer.y * 0.03);
            float dist = length(p * vec2(1.0, 1.15));
            float radial = smoothstep(0.52, 0.0, dist);
            float ray = 0.5 + 0.5 * sin(atan(p.y, p.x) * 5.0 + uTime * 0.18);
            vec3 col = mix(vec3(0.18, 0.36, 0.62), vec3(0.38, 0.86, 0.64), smoothstep(0.35, -0.35, p.x));
            float alpha = radial * (0.11 + ray * 0.035);
            gl_FragColor = vec4(col, alpha);
          }
        `,
      });
      const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
      shaftMesh.position.set(0, 0, -2.5);
      assembly.add(shaftMesh);

      // Soft Circular Bokeh Dust (GLSL radial fade, never harsh squares)
      const count = 90;
      const positions = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const phases = new Float32Array(count);
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 0.8;
        sizes[i] = 4 + Math.random() * 14;
        phases[i] = Math.random() * Math.PI * 2;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
      pGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

      const pMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        },
        vertexShader: /* glsl */ `
          attribute float aSize;
          attribute float aPhase;
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vAlpha;
          void main() {
            vec3 pos = position;
            pos.y += sin(uTime * 0.32 + aPhase) * 0.18;
            pos.x += cos(uTime * 0.24 + aPhase) * 0.12;
            vec4 mv = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = aSize * uPixelRatio * (5.5 / -mv.z);
            gl_Position = projectionMatrix * mv;
            vAlpha = 0.18 + 0.14 * sin(uTime * 0.8 + aPhase);
          }
        `,
        fragmentShader: /* glsl */ `
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float soft = smoothstep(0.5, 0.05, d);
            gl_FragColor = vec4(0.65, 0.82, 0.98, soft * vAlpha);
          }
        `,
      });
      const dust = new THREE.Points(pGeo, pMat);
      scene.add(dust);

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        applyResponsiveOffset(w);
      };
      window.addEventListener('resize', onResize);

      const startTime = performance.now();
      const smooth = { x: 0, y: 0, scroll: 0 };

      const animate = () => {
        rafId = requestAnimationFrame(animate);

        // Skip GPU render completely when Hero is scrolled off-screen (eliminates lag in Projects!)
        const ts = scrollProgressRef?.current ?? 0;
        if (ts >= 0.96) return;

        const t = (performance.now() - startTime) * 0.001;

        const tx = pointerRef?.current?.x ?? 0;
        const ty = pointerRef?.current?.y ?? 0;

        smooth.x += (tx - smooth.x) * 0.05;
        smooth.y += (ty - smooth.y) * 0.05;
        smooth.scroll += (ts - smooth.scroll) * 0.07;

        shaftMat.uniforms.uTime.value = t;
        shaftMat.uniforms.uPointer.value.set(smooth.x, smooth.y);
        pMat.uniforms.uTime.value = t;

        // Subtle machined barrel rotation + scroll Z-explosion
        outerBarrelGroup.rotation.z = t * 0.045 + smooth.x * 0.12 - smooth.scroll * 0.4;
        outerBarrelGroup.rotation.x = smooth.y * 0.14;
        outerBarrelGroup.rotation.y = smooth.x * 0.18;
        outerBarrelGroup.position.z = -1.25 + smooth.scroll * 1.9;

        // Aperture iris opens smoothly on scroll + gentle living breath
        const irisOpen = 0.28 + Math.sin(t * 0.55) * 0.04 + smooth.scroll * 0.55;
        blades.forEach((b) => {
          b.pivot.rotation.z = b.baseAngle - irisOpen;
        });
        irisGroup.position.z = -1.55 - smooth.scroll * 1.2;
        irisGroup.rotation.z = t * 0.025;

        midGlassGroup.rotation.z = -t * 0.06 + smooth.x * 0.16;
        midGlassGroup.rotation.x = smooth.y * 0.18;
        midGlassGroup.position.z = -0.55 + smooth.scroll * 2.4;

        gimbalA.rotation.x = 0.32 + smooth.y * 0.24 + Math.sin(t * 0.35) * 0.05;
        gimbalA.rotation.y = 0.18 + t * 0.08 + smooth.x * 0.2;
        gimbalB.rotation.x = -0.24 - smooth.y * 0.18;
        gimbalB.rotation.z = 0.15 - t * 0.06;
        gimbalGroup.position.z = -0.9 + smooth.scroll * 0.9;

        glassAccents.forEach((g, idx) => {
          g.position.y = g.userData.basePos.y + Math.sin(t * 0.65 + idx * 1.9) * 0.14 + smooth.scroll * 0.45;
          // Keep accents strictly inside the right optical hemisphere (never crash into Hero text/icons!)
          g.position.x = g.userData.basePos.x + Math.sign(g.userData.basePos.x) * smooth.scroll * 0.32;
          g.position.z = g.userData.basePos.z - smooth.scroll * 0.85;
          g.scale.setScalar(Math.max(0.2, 1 - smooth.scroll * 0.45));
          g.rotation.x = g.userData.baseRot.x + smooth.y * 0.25 + Math.sin(t * 0.4 + idx) * 0.08;
          g.rotation.y = g.userData.baseRot.y + smooth.x * 0.28 + Math.cos(t * 0.35 + idx) * 0.08;
        });

        // Smoothly dissolve assembly as visitor leaves the Hero so there's no hard seam
        const baseOp = window.innerWidth >= 1024 ? 1 : 0.38;
        const fadeOut = Math.max(0, baseOp * (1 - smooth.scroll * 1.45));
        container.style.opacity = fadeOut.toFixed(3);

        camera.position.x = smooth.x * 0.4;
        camera.position.y = 0.08 + smooth.y * 0.26;
        camera.lookAt(0, 0, 0);

        dust.rotation.y = t * 0.01 + smooth.x * 0.03;

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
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
      console.warn('OpticalStudioCanvas PBR fallback:', err);
      setFallback(true);
      return undefined;
    }
  }, [pointerRef, scrollProgressRef]);

  if (fallback) {
    return (
      <div className={`pointer-events-none ${className}`} aria-hidden="true">
        <div className="absolute right-[8%] top-[18%] w-[440px] h-[440px] rounded-full border border-optical-blue/30 bg-[radial-gradient(circle_at_center,rgba(91,164,230,0.14),transparent_68%)]" />
      </div>
    );
  }

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}
