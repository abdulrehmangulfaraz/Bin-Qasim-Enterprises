import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme, ThemeMode } from '../context/theme-context';

interface ThemeMaterialRefs {
  scene: THREE.Scene;
  archMat: THREE.MeshStandardMaterial;
  primaryLineMat: THREE.LineBasicMaterial;
  secondaryLineMat: THREE.LineBasicMaterial;
  planeMat: THREE.MeshStandardMaterial;
  nodeMat: THREE.PointsMaterial;
  floorUniforms: {
    uColor: { value: THREE.Color };
    uOpacity: { value: number };
  };
  ambientLight: THREE.AmbientLight;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
}

function applyThemeToScene(refs: ThemeMaterialRefs, mode: ThemeMode): void {
  if (mode === 'light') {
    // Travertine & Architectural Bronze
    refs.scene.fog = new THREE.FogExp2(0xf6f3ee, 0.068);
    refs.archMat.color.setHex(0xb85d27);
    refs.archMat.emissive.setHex(0x3a1806);
    refs.primaryLineMat.color.setHex(0x1e3a3a);
    refs.primaryLineMat.opacity = 0.56;
    refs.secondaryLineMat.color.setHex(0x454b54);
    refs.secondaryLineMat.opacity = 0.28;
    refs.planeMat.color.setHex(0xeae4da);
    refs.planeMat.opacity = 0.2;
    refs.nodeMat.color.setHex(0xb85d27);
    refs.floorUniforms.uColor.value.setHex(0x9f9585);
    refs.floorUniforms.uOpacity.value = 0.34;
    refs.ambientLight.intensity = 1.05;
    refs.keyLight.color.setHex(0xfff1e2);
    refs.keyLight.intensity = 1.45;
    refs.rimLight.color.setHex(0x1e3a3a);
    refs.rimLight.intensity = 0.65;
  } else {
    // Basalt & Luminous Copper
    refs.scene.fog = new THREE.FogExp2(0x0c0e12, 0.068);
    refs.archMat.color.setHex(0xdf7a3b);
    refs.archMat.emissive.setHex(0x5e2809);
    refs.primaryLineMat.color.setHex(0xdf7a3b);
    refs.primaryLineMat.opacity = 0.7;
    refs.secondaryLineMat.color.setHex(0x9ca3af);
    refs.secondaryLineMat.opacity = 0.3;
    refs.planeMat.color.setHex(0x1c222d);
    refs.planeMat.opacity = 0.24;
    refs.nodeMat.color.setHex(0xf29356);
    refs.floorUniforms.uColor.value.setHex(0x4b5563);
    refs.floorUniforms.uOpacity.value = 0.32;
    refs.ambientLight.intensity = 0.85;
    refs.keyLight.color.setHex(0xf29356);
    refs.keyLight.intensity = 1.7;
    refs.rimLight.color.setHex(0x9ca3af);
    refs.rimLight.intensity = 0.85;
  }
}

const ArchitecturalCanvas = () => {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRefs = useRef<ThemeMaterialRefs | null>(null);
  const initialThemeRef = useRef<ThemeMode>(theme);

  useEffect(() => {
    if (themeRefs.current) {
      applyThemeToScene(themeRefs.current, theme);
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometries.push(geo);
      return geo;
    };

    const trackMat = <T extends THREE.Material>(mat: T): T => {
      materials.push(mat);
      return mat;
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );

    const baseCameraPos = new THREE.Vector3(7.2, 4.4, 8.8);
    camera.position.copy(baseCameraPos);
    camera.lookAt(0, 1.55, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight, false);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e2, 1.5);
    keyLight.position.set(8, 12, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9ca3af, 0.75);
    rimLight.position.set(-8, 5, -6);
    scene.add(rimLight);

    // Materials
    const archMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb85d27,
        metalness: 0.45,
        roughness: 0.35,
      })
    );

    const primaryLineMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x1e3a3a,
        transparent: true,
        opacity: 0.56,
      })
    );

    const secondaryLineMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x454b54,
        transparent: true,
        opacity: 0.28,
      })
    );

    const planeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xeae4da,
        transparent: true,
        opacity: 0.2,
        roughness: 0.4,
        metalness: 0.1,
        side: THREE.DoubleSide,
      })
    );

    const nodeMat = trackMat(
      new THREE.PointsMaterial({
        color: 0xb85d27,
        size: 0.11,
        transparent: true,
        opacity: 0.85,
      })
    );

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Seamless Radial-Fade Architectural Datum Floor (zero rectangular bounds)
    const floorUniforms = {
      uColor: { value: new THREE.Color(0x9f9585) },
      uOpacity: { value: 0.34 },
    };

    const radialFloorMat = trackMat(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: floorUniforms,
        vertexShader: `
          varying vec2 vUvPlane;
          void main() {
            vUvPlane = position.xy;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform float uOpacity;
          varying vec2 vUvPlane;
          void main() {
            float dist = length(vUvPlane);
            float radialFade = 1.0 - smoothstep(1.8, 7.2, dist);

            // Subtle concentric rings + orthogonal drafting lines
            float ringDist = abs(fract(dist * 0.72) - 0.5);
            float ringLine = 1.0 - smoothstep(0.0, 0.028, ringDist);

            vec2 grid = abs(fract(vUvPlane * 0.65 - 0.5) - 0.5);
            float gridLineX = 1.0 - smoothstep(0.0, 0.02, grid.x);
            float gridLineY = 1.0 - smoothstep(0.0, 0.02, grid.y);
            float gridLine = max(gridLineX, gridLineY);

            float pattern = max(ringLine * 0.65, gridLine * 0.55);
            float alpha = pattern * radialFade * uOpacity;
            if (alpha < 0.005) discard;
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
      })
    );

    const radialFloorGeo = trackGeo(new THREE.PlaneGeometry(16, 16));
    const radialFloorMesh = new THREE.Mesh(radialFloorGeo, radialFloorMat);
    radialFloorMesh.rotation.x = -Math.PI / 2;
    radialFloorMesh.position.y = -0.02;
    rootGroup.add(radialFloorMesh);

    const pavilionGroup = new THREE.Group();
    rootGroup.add(pavilionGroup);

    // Three Sculptural Parabolic Vaulted Arch Ribs (Golden-Ratio Colonnade)
    const archSpans: Array<{ z: number; span: number; peak: number }> = [
      { z: -1.618, span: 2.8, peak: 3.9 },
      { z: 0, span: 3.4, peak: 4.55 },
      { z: 1.618, span: 2.8, peak: 3.9 },
    ];

    archSpans.forEach(({ z, span, peak }) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-span, 0, z),
        new THREE.Vector3(-span * 0.78, peak * 0.62, z),
        new THREE.Vector3(0, peak, z),
        new THREE.Vector3(span * 0.78, peak * 0.62, z),
        new THREE.Vector3(span, 0, z),
      ]);
      const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 48, 0.048, 10, false));
      const archMesh = new THREE.Mesh(tubeGeo, archMat);
      pavilionGroup.add(archMesh);
    });

    // Translucent Golden-Ratio Canopy Architectural Plane
    const canopyGeo = trackGeo(new THREE.BoxGeometry(5.6, 0.08, 3.6));
    const canopyEdges = trackGeo(new THREE.EdgesGeometry(canopyGeo));
    const canopyPlane = new THREE.Mesh(canopyGeo, planeMat);
    canopyPlane.position.set(0.35, 3.35, 0);
    const canopyWire = new THREE.LineSegments(canopyEdges, primaryLineMat);
    canopyWire.position.copy(canopyPlane.position);
    pavilionGroup.add(canopyPlane, canopyWire);

    // Offset Vertical Monolith Shear Wall (Translucent Architectural Plane)
    const shearGeo = trackGeo(new THREE.BoxGeometry(0.1, 4.4, 2.4));
    const shearEdges = trackGeo(new THREE.EdgesGeometry(shearGeo));
    const shearPlane = new THREE.Mesh(shearGeo, planeMat);
    shearPlane.position.set(-1.35, 2.2, 0);
    const shearWire = new THREE.LineSegments(shearEdges, primaryLineMat);
    shearWire.position.copy(shearPlane.position);
    pavilionGroup.add(shearPlane, shearWire);

    // Fine Structural Truss & Tension Tie Lines
    const trussCoords: number[] = [
      // Longitudinal ridge and purlins connecting the three parabolic ribs
      0, 3.9, -1.618, 0, 4.55, 0,
      0, 4.55, 0, 0, 3.9, 1.618,
      -2.18, 2.42, -1.618, -2.65, 2.82, 0,
      -2.65, 2.82, 0, -2.18, 2.42, 1.618,
      2.18, 2.42, -1.618, 2.65, 2.82, 0,
      2.65, 2.82, 0, 2.18, 2.42, 1.618,
      // Slender perimeter columns
      -2.45, 0, -1.8, -2.45, 3.35, -1.8,
      3.15, 0, -1.8, 3.15, 3.35, -1.8,
      3.15, 0, 1.8, 3.15, 3.35, 1.8,
      -2.45, 0, 1.8, -2.45, 3.35, 1.8,
      // Diagonal structural tie-rods
      -2.45, 0, -1.8, 0, 4.55, 0,
      3.15, 0, 1.8, 0, 4.55, 0,
    ];

    const trussGeo = trackGeo(new THREE.BufferGeometry());
    trussGeo.setAttribute('position', new THREE.Float32BufferAttribute(trussCoords, 3));
    const trussLines = new THREE.LineSegments(trussGeo, secondaryLineMat);
    pavilionGroup.add(trussLines);

    // Intersection datum nodes
    const nodePositions = new Float32Array([
      0, 4.55, 0,
      0, 3.9, -1.618,
      0, 3.9, 1.618,
      -2.45, 3.35, -1.8,
      3.15, 3.35, -1.8,
      3.15, 3.35, 1.8,
      -2.45, 3.35, 1.8,
    ]);
    const nodesGeo = trackGeo(new THREE.BufferGeometry());
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const nodes = new THREE.Points(nodesGeo, nodeMat);
    pavilionGroup.add(nodes);

    rootGroup.position.set(0, -0.7, 0);
    rootGroup.rotation.y = -0.45;

    const refs: ThemeMaterialRefs = {
      scene,
      archMat,
      primaryLineMat,
      secondaryLineMat,
      planeMat,
      nodeMat,
      floorUniforms,
      ambientLight,
      keyLight,
      rimLight,
    };
    themeRefs.current = refs;
    applyThemeToScene(refs, initialThemeRef.current);

    let pointerX = 0;
    let pointerY = 0;
    let scrollProgress = 0;

    const handlePointerMove = (event: MouseEvent) => {
      if (prefersReducedMotion) return;
      pointerX = THREE.MathUtils.clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
      pointerY = THREE.MathUtils.clamp((event.clientY / window.innerHeight) * 2 - 1, -1, 1);
    };

    const handleScroll = () => {
      if (prefersReducedMotion) return;
      scrollProgress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const width = Math.max(entry.contentRect.width, 1);
      const height = Math.max(entry.contentRect.height, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let autoYaw = -0.45;

    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (prefersReducedMotion) {
        renderFrame();
        return;
      }

      autoYaw += 0.0014;
      const targetRotY = autoYaw + pointerX * 0.25;
      const targetRotX = pointerY * 0.09;

      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.045;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.045;

      const targetCamY = baseCameraPos.y - scrollProgress * 1.1;
      const targetCamZ = baseCameraPos.z + scrollProgress * 1.25;
      camera.position.y += (targetCamY - camera.position.y) * 0.06;
      camera.position.z += (targetCamZ - camera.position.z) * 0.06;
      camera.lookAt(0, 1.55 - scrollProgress * 0.25, 0);

      renderFrame();
      rafId = window.requestAnimationFrame(animate);
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      window.cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        pointerX = 0;
        pointerY = 0;
        scrollProgress = 0;
        rootGroup.rotation.set(0, -0.45, 0);
        camera.position.copy(baseCameraPos);
        camera.lookAt(0, 1.55, 0);
        renderFrame();
      } else {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      themeRefs.current = null;
      window.cancelAnimationFrame(rafId);
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();

      geometries.forEach((geo) => geo.dispose());
      materials.forEach((mat) => mat.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative" aria-hidden="true">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

export default ArchitecturalCanvas;
