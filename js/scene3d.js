/**
 * Hearthaven Interactive 3D Architectural Villa Showcase (Three.js)
 * Procedural modern timber-and-concrete residence with smooth pointer orbit,
 * day/sunset lighting toggle, reduced-motion pause control, and property presets.
 */

(function () {
  'use strict';

  const PRESETS = {
    villa: {
      timberHex: 0xb99268,
      stuccoHex: 0xf0ede6,
      roofHex: 0x26282a,
      poolHex: 0x3da8b8,
      upperScaleX: 1.0,
      hasPool: true
    },
    condo: {
      timberHex: 0x9c7b57,
      stuccoHex: 0xf4f5f2,
      roofHex: 0x1e2428,
      poolHex: 0x4bc0c8,
      upperScaleX: 1.18,
      hasPool: true
    },
    residence: {
      timberHex: 0xc28a4f,
      stuccoHex: 0x2c3035,
      roofHex: 0x181a1c,
      poolHex: 0x2c7d8c,
      upperScaleX: 0.92,
      hasPool: false
    },
    estate: {
      timberHex: 0xd0b08a,
      stuccoHex: 0xf8f7f3,
      roofHex: 0x2b2d2f,
      poolHex: 0x3ec5d6,
      upperScaleX: 1.24,
      hasPool: true
    },
    townhouse: {
      timberHex: 0xae8152,
      stuccoHex: 0x38393b,
      roofHex: 0x1a1c1e,
      poolHex: 0x358196,
      upperScaleX: 0.85,
      hasPool: false
    },
    penthouse: {
      timberHex: 0xc7925b,
      stuccoHex: 0x1f2226,
      roofHex: 0x121417,
      poolHex: 0x3c97ab,
      upperScaleX: 1.08,
      hasPool: true
    }
  };

  /**
   * Generates a crisp vertical architectural timber-slat texture on an offscreen canvas.
   */
  function createTimberTexture(baseHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const c = new THREE.Color(baseHex);
    const r = Math.round(c.r * 255);
    const g = Math.round(c.g * 255);
    const b = Math.round(c.b * 255);

    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, 0, 256, 256);

    const slats = 24;
    const slatW = 256 / slats;
    for (let i = 0; i < slats; i++) {
      const shade = ((i * 37) % 18) - 9;
      ctx.fillStyle = `rgb(${Math.min(255, Math.max(0, r + shade))},${Math.min(255, Math.max(0, g + shade))},${Math.min(255, Math.max(0, b + shade))})`;
      ctx.fillRect(i * slatW, 0, slatW - 1.5, 256);
      ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
      ctx.fillRect((i + 1) * slatW - 1.5, 0, 1.5, 256);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 1);
    return texture;
  }

  class Hearthaven3DViewer {
    constructor(container, options) {
      this.container = container;
      this.options = Object.assign({ preset: 'villa', autoRotate: true, sunset: false }, options || {});
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.isAutoRotating = this.prefersReducedMotion ? false : Boolean(this.options.autoRotate);
      this.isSunset = Boolean(this.options.sunset);
      this.isDestroyed = false;
      this.isVisible = true;
      this.rafId = null;

      // Orbit camera spherical state
      this.targetAzimuth = 0.65;
      this.currentAzimuth = 0.65;
      this.targetPolar = 1.15;
      this.currentPolar = 1.15;
      this.radius = 15.2;
      this.isDragging = false;
      this.prevPointer = { x: 0, y: 0 };

      this.init();
    }

    init() {
      if (typeof THREE === 'undefined' || !this.container) return;

      const width = Math.max(this.container.clientWidth, 280);
      const height = Math.max(this.container.clientHeight, 220);

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(this.isSunset ? 0x1d2229 : 0xcbd5d2);
      this.scene.fog = new THREE.Fog(this.isSunset ? 0x1d2229 : 0xcbd5d2, 18, 42);

      this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
      this.updateCameraPosition();

      this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      if ('outputColorSpace' in this.renderer && THREE.SRGBColorSpace) {
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      }

      this.container.innerHTML = '';
      this.container.appendChild(this.renderer.domElement);

      this.setupLights();
      this.buildSiteAndVilla(this.options.preset);
      this.bindEvents();
      this.startLoop();
    }

    setupLights() {
      this.hemiLight = new THREE.HemisphereLight(0xf6f9f7, 0x3b4436, 0.85);
      this.scene.add(this.hemiLight);

      this.sunLight = new THREE.DirectionalLight(0xfff5e4, 1.45);
      this.sunLight.position.set(10, 14, 9);
      this.sunLight.castShadow = true;
      this.sunLight.shadow.mapSize.width = 1024;
      this.sunLight.shadow.mapSize.height = 1024;
      this.sunLight.shadow.camera.near = 2;
      this.sunLight.shadow.camera.far = 36;
      const d = 10;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.bias = -0.0005;
      this.scene.add(this.sunLight);

      this.interiorGlow = new THREE.PointLight(0xffcb80, 2.2, 11);
      this.interiorGlow.position.set(0.2, 1.5, 0.4);
      this.scene.add(this.interiorGlow);

      this.applyLightingMood();
    }

    applyLightingMood() {
      if (!this.scene) return;
      if (this.isSunset) {
        this.scene.background.setHex(0x1b2128);
        this.scene.fog.color.setHex(0x1b2128);
        this.hemiLight.color.setHex(0x6e85a6);
        this.hemiLight.groundColor.setHex(0x1e231c);
        this.hemiLight.intensity = 0.55;
        this.sunLight.color.setHex(0xff9f66);
        this.sunLight.intensity = 1.05;
        this.sunLight.position.set(-10, 6.5, 9);
        this.interiorGlow.intensity = 4.2;
      } else {
        this.scene.background.setHex(0xd4ddd8);
        this.scene.fog.color.setHex(0xd4ddd8);
        this.hemiLight.color.setHex(0xf7faf8);
        this.hemiLight.groundColor.setHex(0x4a5543);
        this.hemiLight.intensity = 0.92;
        this.sunLight.color.setHex(0xfff7ea);
        this.sunLight.intensity = 1.55;
        this.sunLight.position.set(10, 14, 9);
        this.interiorGlow.intensity = 1.8;
      }
    }

    buildSiteAndVilla(presetKey) {
      if (this.villaGroup) {
        this.scene.remove(this.villaGroup);
      }

      const cfg = PRESETS[presetKey] || PRESETS.villa;
      const group = new THREE.Group();
      this.villaGroup = group;

      const timberMat = new THREE.MeshStandardMaterial({
        map: createTimberTexture(cfg.timberHex),
        roughness: 0.72,
        metalness: 0.04
      });

      const stuccoMat = new THREE.MeshStandardMaterial({
        color: cfg.stuccoHex,
        roughness: 0.82,
        metalness: 0.02
      });

      const darkMetalMat = new THREE.MeshStandardMaterial({
        color: cfg.roofHex,
        roughness: 0.45,
        metalness: 0.35
      });

      const warmInteriorMat = new THREE.MeshStandardMaterial({
        color: 0xffdfae,
        emissive: 0xffb35c,
        emissiveIntensity: 0.65,
        roughness: 0.5
      });

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x89a8b2,
        roughness: 0.12,
        metalness: 0.1,
        transmission: 0.55,
        transparent: true,
        opacity: 0.68
      });

      // Architectural ground lawn + stone terrace plinth
      const ground = new THREE.Mesh(
        new THREE.CylinderGeometry(13.5, 13.5, 0.3, 48),
        new THREE.MeshStandardMaterial({ color: 0x5c6e4f, roughness: 0.95 })
      );
      ground.position.y = -0.35;
      ground.receiveShadow = true;
      group.add(ground);

      const plinth = new THREE.Mesh(
        new THREE.BoxGeometry(8.8, 0.28, 6.4),
        new THREE.MeshStandardMaterial({ color: 0xd8d6ce, roughness: 0.85 })
      );
      plinth.position.set(0, -0.06, 0.2);
      plinth.receiveShadow = true;
      plinth.castShadow = true;
      group.add(plinth);

      // Ground floor architectural volume
      const lowerCore = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.1, 3.6), stuccoMat);
      lowerCore.position.set(-0.4, 1.12, -0.5);
      lowerCore.castShadow = true;
      lowerCore.receiveShadow = true;
      group.add(lowerCore);

      // Warm lit living room recess
      const interiorBox = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 1.4), warmInteriorMat);
      interiorBox.position.set(0.3, 1.05, 0.85);
      group.add(interiorBox);

      // Floor-to-ceiling living room glazing
      const lowerGlass = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.9, 0.08), glassMat);
      lowerGlass.position.set(0.3, 1.05, 1.56);
      group.add(lowerGlass);

      // Dark aluminum window mullions
      for (let i = -1.65; i <= 1.75; i += 1.1) {
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.95, 0.12), darkMetalMat);
        mullion.position.set(0.3 + i, 1.05, 1.58);
        group.add(mullion);
      }

      // Cantilevered upper timber volume (signature Hearthaven silhouette)
      const upperWidth = 4.9 * cfg.upperScaleX;
      const upperBox = new THREE.Mesh(new THREE.BoxGeometry(upperWidth, 2.25, 3.9), timberMat);
      upperBox.position.set(0.85, 3.32, 0.05);
      upperBox.castShadow = true;
      upperBox.receiveShadow = true;
      group.add(upperBox);

      // Recessed upper balcony bay + glass railing
      const upperWindowGlow = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.55, 0.15), warmInteriorMat);
      upperWindowGlow.position.set(1.25, 3.25, 1.96);
      group.add(upperWindowGlow);

      const upperGlass = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.65, 0.08), glassMat);
      upperGlass.position.set(1.25, 3.25, 2.02);
      group.add(upperGlass);

      const railing = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 0.06), glassMat);
      railing.position.set(1.25, 2.55, 2.18);
      group.add(railing);

      // Secondary left wing architectural block
      const leftWing = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.75, 3.1), timberMat);
      leftWing.position.set(-2.95, 1.45, -0.35);
      leftWing.castShadow = true;
      leftWing.receiveShadow = true;
      group.add(leftWing);

      // Architectural roof fascia cap
      const roofCap = new THREE.Mesh(new THREE.BoxGeometry(upperWidth + 0.16, 0.14, 4.08), darkMetalMat);
      roofCap.position.set(0.85, 4.48, 0.05);
      roofCap.castShadow = true;
      group.add(roofCap);

      // Reflection Infinity Pool
      this.poolMesh = null;
      if (cfg.hasPool) {
        const poolRim = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 1.95), darkMetalMat);
        poolRim.position.set(1.5, 0.06, 2.35);
        poolRim.receiveShadow = true;
        group.add(poolRim);

        const poolWater = new THREE.Mesh(
          new THREE.PlaneGeometry(4.15, 1.72, 16, 8),
          new THREE.MeshStandardMaterial({
            color: cfg.poolHex,
            roughness: 0.14,
            metalness: 0.25
          })
        );
        poolWater.rotation.x = -Math.PI / 2;
        poolWater.position.set(1.5, 0.13, 2.35);
        group.add(poolWater);
        this.poolMesh = poolWater;
      }

      // Stylized architectural trees & olive shrubs
      const foliageMat = new THREE.MeshStandardMaterial({ color: 0x3f5938, roughness: 0.88 });
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.9 });
      const treePositions = [
        { x: -4.8, z: 1.6, s: 1.15 },
        { x: -4.4, z: -2.4, s: 1.35 },
        { x: 4.9, z: -1.7, s: 1.05 }
      ];

      treePositions.forEach((tp) => {
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * tp.s, 0.16 * tp.s, 1.8 * tp.s, 8), trunkMat);
        trunk.position.y = 0.9 * tp.s;
        trunk.castShadow = true;
        tree.add(trunk);

        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 * tp.s, 1), foliageMat);
        crown.position.y = 2.15 * tp.s;
        crown.scale.set(1, 1.12, 1);
        crown.castShadow = true;
        tree.add(crown);

        tree.position.set(tp.x, -0.1, tp.z);
        group.add(tree);
      });

      // Signature subtle Hearthaven lime beacon point on terrace
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 14, 14),
        new THREE.MeshBasicMaterial({ color: 0x90ff68 })
      );
      beacon.position.set(1.25, 2.95, 2.28);
      group.add(beacon);

      this.scene.add(group);
    }

    setPreset(presetKey) {
      this.options.preset = presetKey;
      this.buildSiteAndVilla(presetKey);
    }

    toggleAutoRotate() {
      this.isAutoRotating = !this.isAutoRotating;
      return this.isAutoRotating;
    }

    toggleLighting() {
      this.isSunset = !this.isSunset;
      this.applyLightingMood();
      return this.isSunset;
    }

    resetView() {
      this.targetAzimuth = 0.68;
      this.targetPolar = 1.18;
    }

    updateCameraPosition() {
      const lookY = 1.75;
      const x = this.radius * Math.sin(this.currentPolar) * Math.sin(this.currentAzimuth);
      const y = lookY + this.radius * Math.cos(this.currentPolar);
      const z = this.radius * Math.sin(this.currentPolar) * Math.cos(this.currentAzimuth);
      this.camera.position.set(x, Math.max(1.2, y), z);
      this.camera.lookAt(0, lookY, 0);
    }

    bindEvents() {
      const el = this.renderer.domElement;

      this._onPointerDown = (e) => {
        this.isDragging = true;
        this.prevPointer.x = e.clientX;
        this.prevPointer.y = e.clientY;
      };

      this._onPointerMove = (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.prevPointer.x;
        const dy = e.clientY - this.prevPointer.y;
        this.prevPointer.x = e.clientX;
        this.prevPointer.y = e.clientY;

        this.targetAzimuth -= dx * 0.007;
        this.targetPolar = Math.max(0.72, Math.min(1.42, this.targetPolar - dy * 0.005));
      };

      this._onPointerUp = () => {
        this.isDragging = false;
      };

      el.addEventListener('pointerdown', this._onPointerDown);
      window.addEventListener('pointermove', this._onPointerMove);
      window.addEventListener('pointerup', this._onPointerUp);

      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => this.handleResize());
        this.resizeObserver.observe(this.container);
      } else {
        this._onResize = () => this.handleResize();
        window.addEventListener('resize', this._onResize);
      }

      if (typeof IntersectionObserver !== 'undefined') {
        this.intersectionObserver = new IntersectionObserver((entries) => {
          this.isVisible = entries[0] ? entries[0].isIntersecting : true;
        });
        this.intersectionObserver.observe(this.container);
      }
    }

    handleResize() {
      if (this.isDestroyed || !this.container || !this.renderer) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      if (w < 10 || h < 10) return;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    }

    startLoop() {
      const tick = (time) => {
        if (this.isDestroyed) return;
        this.rafId = requestAnimationFrame(tick);
        if (!this.isVisible) return;

        if (this.isAutoRotating && !this.isDragging) {
          this.targetAzimuth += 0.0024;
        }

        // Smooth exponential damping
        this.currentAzimuth += (this.targetAzimuth - this.currentAzimuth) * 0.08;
        this.currentPolar += (this.targetPolar - this.currentPolar) * 0.08;
        this.updateCameraPosition();

        if (this.poolMesh && !this.prefersReducedMotion) {
          this.poolMesh.material.roughness = 0.14 + Math.sin(time * 0.0018) * 0.04;
        }

        this.renderer.render(this.scene, this.camera);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    destroy() {
      this.isDestroyed = true;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (this.resizeObserver) this.resizeObserver.disconnect();
      if (this.intersectionObserver) this.intersectionObserver.disconnect();
      window.removeEventListener('pointermove', this._onPointerMove);
      window.removeEventListener('pointerup', this._onPointerUp);
      if (this._onResize) window.removeEventListener('resize', this._onResize);
      if (this.renderer) {
        this.renderer.dispose();
      }
    }
  }

  window.Hearthaven3DViewer = Hearthaven3DViewer;
})();
