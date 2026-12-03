import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PALETTE = [0x11100f, 0x11100f, 0x11100f, 0x1f4f63, 0xe25536, 0xd8b16a];

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      canvas.style.display = 'none';
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 4.4;

    const group = new THREE.Group();
    scene.add(group);

    const count = 1800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let index = 0; index < count; index += 1) {
      const radius = 1.35 + Math.random() * 0.95;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi);
      color.setHex(PALETTE[Math.floor(Math.random() * PALETTE.length)]);
      colors[index * 3] = color.r;
      colors[index * 3 + 1] = color.g;
      colors[index * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geometry, material);
    group.add(points);

    const rings = [
      { radius: 1.28, opacity: 0.22, rx: Math.PI * 0.32, ry: Math.PI * 0.1, speed: 0.0009 },
    ].map((config) => {
      const geometry = new THREE.TorusGeometry(config.radius, 0.006, 8, 240);
      const material = new THREE.MeshBasicMaterial({
        color: 0x151412,
        transparent: true,
        opacity: config.opacity,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.x = config.rx;
      mesh.rotation.y = config.ry;
      group.add(mesh);
      return { ...config, mesh, geometry, material };
    });

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const onPointer = (event) => {
      const rect = stage.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const resize = () => {
      const width = stage.clientWidth || 1;
      const height = stage.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    stage.addEventListener('pointermove', onPointer);

    let frame = 0;
    const render = () => {
      target.x += (pointer.x * 0.26 - target.x) * 0.045;
      target.y += (pointer.y * 0.2 - target.y) * 0.045;
      group.rotation.y += 0.0018;
      group.rotation.x = target.y;
      group.rotation.z = target.x * 0.18;
      rings.forEach((ring) => {
        ring.mesh.rotation.z += ring.speed;
      });
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };

    if (reduceMotion) {
      renderer.render(scene, camera);
    } else {
      render();
    }

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      stage.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      material.dispose();
      rings.forEach((ring) => {
        ring.geometry.dispose();
        ring.material.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="lp-hero-canvas" aria-hidden="true" />;
}
