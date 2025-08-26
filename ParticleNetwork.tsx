import React, { useRef, useEffect } from 'react';

const ParticleNetwork: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 100; // Increased particle count
    const maxDistance = 100; // Slightly smaller connection distance

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      pulse: number; // For glowing effect
      pulseSpeed: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Stronger horizontal velocity, mostly left to right
        this.vx = Math.random() * 0.5 + 0.1;
        this.vy = Math.random() * 0.4 - 0.2;
        this.radius = Math.random() * 1.5 + 1;
        this.pulse = 0;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around horizontally
        if (this.x > canvas.width + 5) {
          this.x = -5;
        }
        // Bounce vertically
        if (this.y < 0 || this.y > canvas.height) {
          this.vy *= -1;
        }

        // Update pulse for glowing effect
        this.pulse += this.pulseSpeed;
        if (this.pulse > Math.PI * 2) {
          this.pulse = 0;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        const radius = this.radius + Math.sin(this.pulse) * 0.5;
        ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = 'hsl(173 100% 48% / 0.8)';
        ctx.fill();
      }
    }

    const init = () => {
      resizeCanvas();
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const connect = () => {
      if (!ctx) return;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            // Make lines more visible and related to primary/secondary colors
            ctx.strokeStyle = `hsl(255 65% 60% / ${1 - distance / maxDistance})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      connect();
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    window.addEventListener('resize', init);

    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Increased opacity for more presence
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40" />;
};

export default ParticleNetwork;