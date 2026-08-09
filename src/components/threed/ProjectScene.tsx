import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ProjectSceneProps {
  index: number;
  className?: string;
}

// Generate exact Three.js 3D wireframe line segments
function getThreeWireframeLines(index: number) {
  const shapeType = index % 5;
  let geo: THREE.BufferGeometry;

  if (shapeType === 0) {
    geo = new THREE.TorusKnotGeometry(0.92, 0.26, 32, 8);
  } else if (shapeType === 1) {
    geo = new THREE.OctahedronGeometry(1.22, 0);
  } else if (shapeType === 2) {
    geo = new THREE.SphereGeometry(1.15, 8, 8);
  } else if (shapeType === 3) {
    geo = new THREE.BoxGeometry(1.3, 1.3, 1.3, 3, 3, 3);
  } else {
    geo = new THREE.TorusGeometry(0.85, 0.32, 12, 16);
  }

  const wireframeGeo = new THREE.WireframeGeometry(geo);
  const pos = wireframeGeo.attributes.position.array as Float32Array;
  const lines: Array<[[number, number, number], [number, number, number]]> = [];

  for (let i = 0; i < pos.length; i += 6) {
    lines.push([
      [pos[i], pos[i + 1], pos[i + 2]],
      [pos[i + 3], pos[i + 4], pos[i + 5]]
    ]);
  }

  geo.dispose();
  wireframeGeo.dispose();
  return lines;
}

const ProjectScene = ({ index = 0, className = '' }: ProjectSceneProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let rx = 0, ry = 0, rz = 0;
    const speedX = 0.005 + (index % 3) * 0.002;
    const speedY = 0.008 + (index % 2) * 0.003;
    const lines = getThreeWireframeLines(index);

    let isVisible = true;
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.05 });
    observer.observe(canvas);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      if (isVisible) {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        ctx.clearRect(0, 0, w, h);

        rx += speedX;
        ry += speedY;
        rz += 0.003;

        const cosX = Math.cos(rx), sinX = Math.sin(rx);
        const cosY = Math.cos(ry), sinY = Math.sin(ry);
        const cosZ = Math.cos(rz), sinZ = Math.sin(rz);

        const fov = Math.min(w, h) * 0.70;
        const cx = w / 2;
        const cy = h / 2;

        const rotateAndProject = (pt: [number, number, number]): [number, number] => {
          const [vx, vy, vz] = pt;
          // Rotate X
          const y1 = vy * cosX - vz * sinX;
          const z1 = vy * sinX + vz * cosX;
          // Rotate Y
          const x2 = vx * cosY + z1 * sinY;
          const z2 = -vx * sinY + z1 * cosY;
          // Rotate Z
          const x3 = x2 * cosZ - y1 * sinZ;
          const y3 = x2 * sinZ + y1 * cosZ;

          const dist = 2.4;
          const scale = fov / (z2 + dist);
          return [cx + x3 * scale, cy + y3 * scale];
        };

        ctx.strokeStyle = 'rgba(230, 57, 70, 0.55)';
        ctx.lineWidth = 1.5;

        for (const [pt1, pt2] of lines) {
          const p1 = rotateAndProject(pt1);
          const p2 = rotateAndProject(pt2);
          ctx.beginPath();
          ctx.moveTo(p1[0], p1[1]);
          ctx.lineTo(p2[0], p2[1]);
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [index]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full pointer-events-none select-none ${className}`}
    />
  );
};

export default ProjectScene;

