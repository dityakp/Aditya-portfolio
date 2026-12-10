import React, { useRef, useEffect, useState } from 'react';
import { Application } from '@splinetool/runtime';

interface SplineSceneProps {
  scene: string;
  className?: string;
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    // Pass { alpha: true } so the WebGL context is created with an alpha channel.
    // Without this, Spline composites against a solid black background regardless
    // of what setBackgroundColor is called with.
    // @ts-ignore - The alpha property is valid for the underlying canvas context despite missing type definitions
    const app = new Application(canvas, { alpha: true });

    app.load(scene)
      .then(() => {
        // Belt-and-suspenders: set transparent background after load too
        app.setBackgroundColor('rgba(0,0,0,0)');

        // Try to hide text/branding objects
        const namesToHide = [
          'Text', 'text', 'NEXBOT', 'Nexbot', 'nexbot',
          'Title', 'title', 'Label', 'label',
          'Shape 0', 'Shape 1', 'Shape 2', 'Shape 3',
          'Shape 4', 'Shape 5', 'Shape 6',
        ];
        for (const name of namesToHide) {
          try {
            const obj = app.findObjectByName(name);
            if (obj) obj.visible = false;
          } catch (e) { }
        }

        setLoading(false);
      })
      .catch((err: any) => {
        console.error('Spline failed to load:', err);
        setError(true);
        setLoading(false);
      });

    // Throttle pointermove to once per animation frame using rAF.
    // Firing on every mousemove (60-120hz) causes Spline's internal look-at
    // lerp to receive too many tiny deltas and visibly oscillate/vibrate.
    let latestX = 0;
    let latestY = 0;
    let rafPending = false;
    // Cache rect — getBoundingClientRect forces a reflow when called every frame.
    // Refresh only on resize since the robot widget is fixed-position.
    let cachedRect = canvas.getBoundingClientRect();
    const refreshRect = () => { cachedRect = canvas.getBoundingClientRect(); };
    window.addEventListener('resize', refreshRect, { passive: true });

    const dispatchToCanvas = () => {
      rafPending = false;
      if (!canvasRef.current) return;
      const rect = cachedRect;

      const event = new PointerEvent('pointermove', {
        clientX: latestX,
        clientY: latestY,
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        pointerType: 'mouse',
      });

      Object.defineProperties(event, {
        offsetX: { get: () => latestX - rect.left },
        offsetY: { get: () => latestY - rect.top },
        pageX: { get: () => latestX + window.scrollX },
        pageY: { get: () => latestY + window.scrollY },
      });

      canvas.dispatchEvent(event);
    };

    const handleMouseMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(dispatchToCanvas);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', refreshRect);
      app.dispose();
    };
  }, [scene]);

  if (error) return null;

  return (
    <div
      className={`relative ${className || ''}`}
      style={{
        // No overflow:hidden here — that's what creates the visible box edge.
        // The clip for the walk-in animation lives in App.tsx's wrapper instead.
        background: 'transparent',
      }}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          display: loading ? 'none' : 'block',
          background: 'transparent',
          // Apply filter to the canvas itself — drop-shadow only affects
          // non-transparent pixels (the robot), not the whole rectangle.
          filter: 'brightness(2.5) contrast(1.3) sepia(0.5) hue-rotate(30deg) saturate(2) drop-shadow(0 0 15px rgba(204, 255, 0, 0.5))',
        }}
      />
    </div>
  );
}