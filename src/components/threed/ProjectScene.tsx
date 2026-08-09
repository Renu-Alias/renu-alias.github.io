import { useEffect, useRef } from 'react';

interface ProjectSceneProps {
  index: number;
  className?: string;
}

// 3D wireframe shapes generated mathematically
function getShapeVerticesAndEdges(index: number) {
  const shapeType = Math.abs(index) % 5;

  if (shapeType === 0) {
    // Torus Knot approximation / Ring Lattice
    const vertices: [number, number, number][] = [];
    const edges: [number, number][] = [];
    const p = 2, q = 3, N = 32;
    for (let i = 0; i < N; i++) {
      const u = (i / N) * Math.PI * 2;
      const r = 0.6 + 0.25 * Math.cos(q * u);
      const x = r * Math.cos(p * u);
      const y = r * Math.sin(p * u);
      const z = 0.35 * Math.sin(q * u);
      vertices.push([x, y, z]);
    }
    for (let i = 0; i < N; i++) {
      edges.push([i, (i + 1) % N]);
      edges.push([i, (i + 3) % N]);
    }
    return { vertices, edges };
  }

  if (shapeType === 1) {
    // Octahedron
    const vertices: [number, number, number][] = [
      [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]
    ];
    const edges: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];
    return { vertices, edges };
  }

  if (shapeType === 2) {
    // Icosahedron / Geodesic Sphere
    const phi = (1 + Math.sqrt(5)) / 2;
    const a = 0.75, b = a / phi;
    const vertices: [number, number, number][] = [
      [-b, a, 0], [b, a, 0], [-b, -a, 0], [b, -a, 0],
      [0, -b, a], [0, b, a], [0, -b, -a], [0, b, -a],
      [a, 0, -b], [a, 0, b], [-a, 0, -b], [-a, 0, b]
    ];
    const edges: [number, number][] = [
      [0, 1], [0, 5], [0, 7], [0, 10], [0, 11],
      [1, 5], [1, 7], [1, 8], [1, 9],
      [2, 3], [2, 4], [2, 6], [2, 10], [2, 11],
      [3, 4], [3, 6], [3, 8], [3, 9],
      [4, 5], [4, 9], [4, 11],
      [5, 9], [5, 11],
      [6, 7], [6, 8], [6, 10],
      [7, 8], [7, 10],
      [8, 9], [10, 11]
    ];
    return { vertices, edges };
  }

  if (shapeType === 3) {
    // Hyper-Cube / Cage
    const s = 0.75;
    const vertices: [number, number, number][] = [
      [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
      [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s],
      [-s * 0.5, -s * 0.5, -s * 0.5], [s * 0.5, -s * 0.5, -s * 0.5], [s * 0.5, s * 0.5, -s * 0.5], [-s * 0.5, s * 0.5, -s * 0.5],
      [-s * 0.5, -s * 0.5, s * 0.5], [s * 0.5, -s * 0.5, s * 0.5], [s * 0.5, s * 0.5, s * 0.5], [-s * 0.5, s * 0.5, s * 0.5]
    ];
    const edges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7],
      [8, 9], [9, 10], [10, 11], [11, 8], [12, 13], [13, 14], [14, 15], [15, 12], [8, 12], [9, 13], [10, 14], [11, 15],
      [0, 8], [1, 9], [2, 10], [3, 11], [4, 12], [5, 13], [6, 14], [7, 15]
    ];
    return { vertices, edges };
  }

  // Torus / Ring
  const vertices: [number, number, number][] = [];
  const edges: [number, number][] = [];
  const R = 0.7, r = 0.28, N = 12, M = 8;
  for (let i = 0; i < N; i++) {
    const u = (i / N) * Math.PI * 2;
    for (let j = 0; j < M; j++) {
      const v = (j / M) * Math.PI * 2;
      const x = (R + r * Math.cos(v)) * Math.cos(u);
      const y = (R + r * Math.cos(v)) * Math.sin(u);
      const z = r * Math.sin(v);
      vertices.push([x, y, z]);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < M; j++) {
      const idx = i * M + j;
      const nextJ = i * M + ((j + 1) % M);
      const nextI = ((i + 1) % N) * M + j;
      edges.push([idx, nextJ]);
      edges.push([idx, nextI]);
    }
  }
  return { vertices, edges };
}

const ProjectScene = ({ index = 0, className = '' }: ProjectSceneProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let rx = 0.4, ry = 0.2, rz = 0.1;
    const speedX = 0.006 + (index % 3) * 0.002;
    const speedY = 0.009 + (index % 2) * 0.003;
    const { vertices, edges } = getShapeVerticesAndEdges(index);

    let isVisible = true;
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.01 });
    observer.observe(canvas);

    const updateBounds = () => {
      const parent = canvas.parentElement;
      const rect = canvas.getBoundingClientRect();
      const width = rect.width || (parent ? parent.clientWidth : 200);
      const height = rect.height || (parent ? parent.clientHeight : 160);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(width * dpr, 100);
      canvas.height = Math.max(height * dpr, 100);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateBounds();
    window.addEventListener('resize', updateBounds);

    const render = () => {
      if (isVisible) {
        const w = canvas.clientWidth || (canvas.parentElement?.clientWidth ?? 200);
        const h = canvas.clientHeight || (canvas.parentElement?.clientHeight ?? 160);

        if (w > 0 && h > 0) {
          ctx.clearRect(0, 0, w, h);

          // Subtle ambient grid backdrop
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
          ctx.lineWidth = 1;
          const gridSize = 24;
          for (let x = 0; x < w; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
          }
          for (let y = 0; y < h; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
          }

          rx += speedX;
          ry += speedY;
          rz += 0.002;

          const cosX = Math.cos(rx), sinX = Math.sin(rx);
          const cosY = Math.cos(ry), sinY = Math.sin(ry);
          const cosZ = Math.cos(rz), sinZ = Math.sin(rz);

          const projected: [number, number, number][] = [];
          const fov = Math.min(w, h) * 0.52;
          const cx = w / 2;
          const cy = h / 2;

          for (const [vx, vy, vz] of vertices) {
            // Rotate X
            let y1 = vy * cosX - vz * sinX;
            let z1 = vy * sinX + vz * cosX;
            // Rotate Y
            let x2 = vx * cosY + z1 * sinY;
            let z2 = -vx * sinY + z1 * cosY;
            // Rotate Z
            let x3 = x2 * cosZ - y1 * sinZ;
            let y3 = x2 * sinZ + y1 * cosZ;

            const dist = 2.4;
            const scale = fov / (z2 + dist);
            projected.push([cx + x3 * scale, cy + y3 * scale, z2]);
          }

          // Draw edges with depth opacity
          for (const [i1, i2] of edges) {
            const p1 = projected[i1];
            const p2 = projected[i2];
            if (p1 && p2) {
              const avgZ = (p1[2] + p2[2]) / 2;
              const alpha = Math.max(0.15, Math.min(0.65, 0.45 - avgZ * 0.15));
              ctx.strokeStyle = `rgba(230, 57, 70, ${alpha})`;
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(p1[0], p1[1]);
              ctx.lineTo(p2[0], p2[1]);
              ctx.stroke();
            }
          }

          // Draw glowing node vertices
          for (const p of projected) {
            const alpha = Math.max(0.3, Math.min(0.95, 0.6 - p[2] * 0.2));
            ctx.fillStyle = `rgba(230, 57, 70, ${alpha})`;
            ctx.beginPath();
            ctx.arc(p[0], p[1], 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', updateBounds);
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


