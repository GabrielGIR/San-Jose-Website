import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  speed: number;
}

const PARTICLE_HEX = '#08fafa'; // RGB (blanco azulado)
const BAND_TOP = 0.06; // zona vertical donde viven las partículas (fracción del alto)
const BAND_BOTTOM = 0.62;

@Component({
  selector: 'app-background',
  templateUrl: './background.html',
  styleUrl: './background.css',
})
export class Background {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.start());
  }

  private start(): void {
    const canvas = this.canvasRef().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return; // p. ej. jsdom en los tests

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frameId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(70, Math.floor((width * height) / 25000));
      particles = Array.from({ length: count }, () => this.createParticle(width, height));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const top = height * BAND_TOP;
      const bottom = height * BAND_BOTTOM;

      for (const p of particles) {
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < top) p.y = bottom;
          if (p.y > bottom) p.y = top;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
        }

        const twinkle = 0.4 + 0.6 * Math.sin(time * 0.001 * p.speed + p.phase) ** 2;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = PARTICLE_HEX;
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (!reduceMotion) frameId = requestAnimationFrame(draw);
    };

    // se adapta al tamaño del hero (no de la ventana)
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    frameId = requestAnimationFrame(draw);

    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    });
  }

  private createParticle(w: number, h: number): Particle {
    return {
      x: Math.random() * w,
      y: h * (BAND_TOP + Math.random() * (BAND_BOTTOM - BAND_TOP)),
      r: Math.random() * 1.8 + 1.5,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
      alpha: Math.random() * 0.55 + 0.15,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 1.2 + 0.4,
    };
  }
}
