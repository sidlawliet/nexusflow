import React, { useEffect, useRef } from 'react';

export default function ParticleCanvas({
  particleColor = 'rgba(255, 200, 1, 0.4)',
  particleCount = 60,
  speedFactor = 1,
  waveAmplitude = 25,
  waveFrequency = 0.002,
  interactionRadius = 150,
  mouseForce = 0.8
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let width = 0;
    let height = 0;

    // Handle sizing
    const resize = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      width = canvas.width = rect?.width || window.innerWidth;
      height = canvas.height = rect?.height || 500;
      initParticles();
    };

    // Initialize particles in a wavy pattern
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        // Distribute across the width
        const x = (width / particleCount) * i + Math.random() * (width / particleCount);
        const baseY = height * 0.2 + Math.random() * (height * 0.6);
        
        particles.push({
          x,
          y: baseY,
          baseY,
          size: Math.random() * 2 + 1,
          angle: Math.random() * Math.PI * 2,
          speed: (Math.random() * 0.5 + 0.2) * speedFactor,
          phase: Math.random() * Math.PI * 2,
          vx: 0,
          vy: 0
        });
      }
    };

    const resizeObserver = new ResizeObserver(() => resize());
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    resize();

    // Mouse event handlers for the parent container
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    const parent = containerRef.current;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      particles.forEach((p) => {
        // 1. Progress the base wave motion
        p.phase += waveFrequency * p.speed;
        const waveY = p.baseY + Math.sin(p.phase + p.x * 0.005) * waveAmplitude;

        // 2. Mouse interaction logic
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < interactionRadius) {
            // Calculate force directed away from mouse (repulsion)
            const force = (interactionRadius - dist) / interactionRadius;
            const angle = Math.atan2(dy, dx);
            
            // Push velocity
            p.vx += Math.cos(angle) * force * mouseForce;
            p.vy += Math.sin(angle) * force * mouseForce;
          }
        }

        // Apply friction/decay to velocity
        p.vx *= 0.92;
        p.vy *= 0.92;

        // Update position
        p.x += p.speed + p.vx;
        // Float back toward wave position + push velocity
        p.y += (waveY - p.y) * 0.1 + p.vy;

        // Wrap around horizontal boundaries
        if (p.x > width) {
          p.x = 0;
          p.baseY = height * 0.2 + Math.random() * (height * 0.6);
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.shadowBlur = 4;
        ctx.shadowColor = particleColor;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      resizeObserver.disconnect();
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleColor, particleCount, speedFactor, waveAmplitude, waveFrequency, interactionRadius, mouseForce]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
