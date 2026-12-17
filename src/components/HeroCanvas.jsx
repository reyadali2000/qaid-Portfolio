import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Generates a procedural studio HDR-like environment texture on an offscreen canvas
 * so the metallic torus knot reflects crisp lime-green (#38bdf8), cool ice (#9fb4d8),
 * and high-contrast studio white highlights without external HDR assets.
 */
function createStudioEnvTexture(renderer) {
  const width = 512;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Deep dark studio base
  ctx.fillStyle = '#060708';
  ctx.fillRect(0, 0, width, height);

  // Soft cool-ice upper hemisphere fill
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, 'rgba(226, 238, 255, 0.35)');
  skyGrad.addColorStop(0.45, 'rgba(18, 22, 28, 0.2)');
  skyGrad.addColorStop(1, 'rgba(6, 7, 8, 1)');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  const addSoftbox = (x, y, rx, ry, color, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    grad.addColorStop(0, color);
    grad.addColorStop(0.45, color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Bright studio white strips for crisp chrome speculars
  addSoftbox(width * 0.22, height * 0.22, 70, 26, '#ffffff', 0.95);
  addSoftbox(width * 0.72, height * 0.28, 85, 32, '#e2eeff', 0.85);
  // Signature neon-lime rim lights
  addSoftbox(width * 0.35, height * 0.72, 95, 40, '#38bdf8', 0.95);
  addSoftbox(width * 0.82, height * 0.65, 80, 35, '#0284c7', 0.8);
  // Cool steel-blue contrast rim
  addSoftbox(width * 0.55, height * 0.48, 70, 45, '#7aa4d6', 0.65);

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return envRT;
}

function createGlowTexture(innerColor, outerColor) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.28, outerColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

export default function HeroCanvas({ isRtl }) {
  const mountRef = useRef(null);
  const rtlRef = useRef(isRtl);

  useEffect(() => {
    rtlRef.current = isRtl;
  }, [isRtl]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationId = 0;
    let disposed = false;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const envRT = createStudioEnvTexture(renderer);
    scene.environment = envRT.texture;

    // Sculpture group (shifts right in LTR, left in RTL)
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const knotGeo = new THREE.TorusKnotGeometry(1.12, 0.34, 220, 44, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.96,
      roughness: 0.08,
      envMapIntensity: 1.75,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // Thin orbital ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.014, 16, 160);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x9fb4d8,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.set(Math.PI * 0.38, Math.PI * 0.14, 0.2);
    sculptureGroup.add(ringMesh);

    // Glowing inner core
    const coreGeo = new THREE.SphereGeometry(0.38, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    const coreGlowTex = createGlowTexture('rgba(56, 189, 248,0.9)', 'rgba(56, 189, 248,0.22)');
    const coreHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: coreGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coreHalo.scale.set(2.4, 2.4, 1);
    sculptureGroup.add(coreHalo);

    // Central optical flare for scroll dive transition
    const flareTex = createGlowTexture('rgba(255,255,255,0.95)', 'rgba(56, 189, 248,0.16)');
    const centerFlare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: flareTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    centerFlare.position.set(0, 0, -2.5);
    centerFlare.scale.set(4.5, 4.5, 1);
    scene.add(centerFlare);

    // Lighting
    const limeLight = new THREE.PointLight(0x38bdf8, 9, 12);
    limeLight.position.set(0, 0, 0.4);
    sculptureGroup.add(limeLight);

    const keyLight = new THREE.DirectionalLight(0xe2eeff, 2.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.2);
    rimLight.position.set(-4, -3, 2);
    scene.add(rimLight);

    // Starfield particles
    const starCount = 750;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 28;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 22 - 3;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xe2eeff,
      size: 0.042,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // State for pointer and scroll interpolation
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let targetXOffset = 1.65;

    const handlePointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;
      animationId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      const vh = window.innerHeight || 900;
      const scrollNorm = Math.min(Math.max(window.scrollY / vh, 0), 3);

      // Smooth pointer tracking
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Responsive offset: on mobile tuck gently upper-right & dimmed so text stays crisp; on desktop offset right (or left in RTL)
      const isDesktop = window.innerWidth >= 1024;
      const desiredOffset = isDesktop ? (rtlRef.current ? -1.75 : 1.75) : (rtlRef.current ? -0.9 : 0.9);
      targetXOffset += (desiredOffset - targetXOffset) * 0.08;

      // Scroll-driven dive and fade
      const diveProgress = Math.min(scrollNorm / 1.15, 1);
      sculptureGroup.position.x = targetXOffset * (1 - diveProgress * 0.65) + pointer.x * 0.25;
      sculptureGroup.position.y = (isDesktop ? 0.05 : 1.15) + pointer.y * 0.2 + diveProgress * 0.5;
      sculptureGroup.position.z = diveProgress * 4.2;

      const scaleFactor = (isDesktop ? 1 : 0.52) * (1 + diveProgress * 0.45);
      sculptureGroup.scale.setScalar(scaleFactor);

      // Fade sculpture as user scrolls past hero into Selected Work
      const mobileDim = isDesktop ? 1 : 0.48;
      const knotOpacity = Math.max(0, 1 - Math.max(0, scrollNorm - 0.35) * 1.45) * mobileDim;
      knotMesh.visible = knotOpacity > 0.02;
      ringMesh.visible = knotOpacity > 0.02;
      coreMesh.visible = knotOpacity > 0.02;
      coreHalo.visible = knotOpacity > 0.02;

      knotMat.transparent = knotOpacity < 0.99;
      knotMat.opacity = knotOpacity;
      ringMat.opacity = 0.55 * knotOpacity;
      coreMat.transparent = knotOpacity < 0.99;
      coreMat.opacity = knotOpacity;
      coreHalo.material.opacity = knotOpacity * 0.95;

      // Mid-scroll optical flare peaks around scrollNorm ~ 0.85
      const flarePeak = Math.max(0, 1 - Math.abs(scrollNorm - 0.85) * 1.6);
      centerFlare.material.opacity = flarePeak * 0.6;

      // Continuous rotation
      knotMesh.rotation.x = elapsed * 0.22 + pointer.y * 0.35 + scrollNorm * 0.9;
      knotMesh.rotation.y = elapsed * 0.34 + pointer.x * 0.45 + scrollNorm * 1.2;
      ringMesh.rotation.z = elapsed * 0.25;
      ringMesh.rotation.x = Math.PI * 0.38 + Math.sin(elapsed * 0.5) * 0.08;

      // Ambient starfield drift
      stars.rotation.y = elapsed * 0.015 + pointer.x * 0.04;
      stars.rotation.x = pointer.y * 0.03 + scrollNorm * 0.12;

      // Fade canvas softly before the lime CTA & footer
      const docHeight = document.documentElement.scrollHeight - vh;
      const totalProgress = docHeight > 0 ? window.scrollY / docHeight : 0;
      container.style.opacity = String(Math.max(0.18, 1 - Math.max(0, totalProgress - 0.55) * 1.8));

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      knotGeo.dispose();
      knotMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      coreGlowTex.dispose();
      flareTex.dispose();
      starGeo.dispose();
      starMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
    />
  );
}
