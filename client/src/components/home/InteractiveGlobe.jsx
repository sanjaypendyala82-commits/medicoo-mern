import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DESTINATION_PINS = [
  { name: 'Russia', slug: 'russia', lat: 55.7558, lng: 37.6173, flag: '🇷🇺' },
  { name: 'Georgia', slug: 'georgia', lat: 41.7151, lng: 44.8271, flag: '🇬🇪' },
  { name: 'Kyrgyzstan', slug: 'kyrgyzstan', lat: 42.8746, lng: 74.5698, flag: '🇰🇬' },
  { name: 'Uzbekistan', slug: 'uzbekistan', lat: 41.2995, lng: 69.2401, flag: '🇺🇿' },
  { name: 'Armenia', slug: 'armenia', lat: 40.1792, lng: 44.4991, flag: '🇦🇲' },
  { name: 'Vietnam', slug: 'vietnam', lat: 21.0285, lng: 105.8542, flag: '🇻🇳' },
];

export default function InteractiveGlobe() {
  const canvasRef = useRef(null);
  const [hoveredPin, setHoveredPin] = useState(null);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const rotationRef = useRef(0);
  const isHoveredRef = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth * window.devicePixelRatio || 500;
      canvas.height = parent.clientHeight * window.devicePixelRatio || 500;
    };
    resize();
    window.addEventListener('resize', resize);

    // Render loop
    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      const radius = Math.min(width, height) * 0.42;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Auto-rotate if not hovering over a pin
      if (!isHoveredRef.current) {
        rotationRef.current += 0.005; // ~25 sec full rotation
      }

      const rot = rotationRef.current;

      // Draw Globe Sphere Outer Glow
      const bgGlow = ctx.createRadialGradient(centerX, centerY, radius * 0.8, centerX, centerY, radius * 1.1);
      bgGlow.addColorStop(0, 'rgba(225, 91, 63, 0.15)');
      bgGlow.addColorStop(1, 'rgba(31, 56, 100, 0)');
      ctx.fillStyle = bgGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.1, 0, Math.PI * 2);
      ctx.fill();

      // Draw Globe Base Sphere
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(225, 91, 63, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw Latitude Grids
      for (let lat = -60; lat <= 60; lat += 30) {
        const radLat = (lat * Math.PI) / 180;
        const rLat = radius * Math.cos(radLat);
        const yLat = centerY - radius * Math.sin(radLat);

        ctx.beginPath();
        ctx.ellipse(centerX, yLat, rLat, rLat * 0.25, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw Longitude Meridian Lines
      for (let lng = 0; lng < 360; lng += 45) {
        const radLng = ((lng + rot * (180 / Math.PI)) * Math.PI) / 180;
        const xLng = centerX + radius * Math.sin(radLng);

        ctx.beginPath();
        ctx.ellipse(centerX + (xLng - centerX) * 0.5, centerY, Math.abs(xLng - centerX), radius, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw Pins & Check Collisions
      let currentHovered = null;

      DESTINATION_PINS.forEach((pin) => {
        // Spherical coordinate math
        const latRad = (pin.lat * Math.PI) / 180;
        const lngRad = ((pin.lng + rot * (180 / Math.PI)) * Math.PI) / 180;

        const x = centerX + radius * Math.cos(latRad) * Math.sin(lngRad);
        const y = centerY - radius * Math.sin(latRad);
        const z = radius * Math.cos(latRad) * Math.cos(lngRad);

        // Only draw pins on the front hemisphere (z > -radius * 0.2)
        if (z > -radius * 0.2) {
          const pinAlpha = Math.min(1, Math.max(0.2, (z + radius * 0.2) / (radius * 1.2)));

          // Pulsing Coral Glow Outer Ring
          const pulse = (Math.sin(Date.now() * 0.005 + pin.lat) + 1) / 2;
          const outerR = 10 + pulse * 8;

          ctx.beginPath();
          ctx.arc(x, y, outerR, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(225, 91, 63, ${0.2 * pinAlpha})`;
          ctx.fill();

          // Pin Core Dot (Coral #E15B3F)
          ctx.beginPath();
          ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(225, 91, 63, ${pinAlpha})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();

          // Mouse hit test (normalized to canvas CSS display size)
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;

          if (canvas.lastMousePos) {
            const mouseX = canvas.lastMousePos.x * scaleX;
            const mouseY = canvas.lastMousePos.y * scaleY;
            const dist = Math.hypot(mouseX - x, mouseY - y);

            if (dist < 18) {
              currentHovered = { ...pin, screenX: x / scaleX, screenY: y / scaleY };
            }
          }
        }
      });

      if (currentHovered) {
        isHoveredRef.current = true;
        setHoveredPin(currentHovered);
        setActiveTooltip(currentHovered);
      } else {
        isHoveredRef.current = false;
        setHoveredPin(null);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      canvas.lastMousePos = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      canvas.lastMousePos = null;
      isHoveredRef.current = false;
      setHoveredPin(null);
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] sm:h-[480px] flex items-center justify-center pointer-events-auto select-none">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />

      {/* Interactive Destination Tooltip (on pin hover / tap) */}
      {activeTooltip && (
        <div
          style={{
            left: `${Math.min(Math.max(activeTooltip.screenX - 100, 10), 280)}px`,
            top: `${Math.max(activeTooltip.screenY - 80, 10)}px`,
          }}
          className="absolute z-30 bg-navy border border-coral text-white p-3 rounded-2xl shadow-2xl animate-fade-in w-52 pointer-events-auto"
          onMouseEnter={() => { isHoveredRef.current = true; }}
          onMouseLeave={() => { isHoveredRef.current = false; setActiveTooltip(null); }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">{activeTooltip.flag}</span>
            <span className="font-display font-bold text-sm text-white">MBBS in {activeTooltip.name}</span>
          </div>
          <p className="text-[10px] text-white/70">NMC & WHO Recognized Universities</p>
          <button
            onClick={() => navigate(`/countries/${activeTooltip.slug}`)}
            className="mt-2 text-xs font-semibold text-coral hover:underline inline-flex items-center gap-1"
          >
            View MBBS Program →
          </button>
        </div>
      )}

      {/* Quick Pin Indicator Legend */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-navy/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[11px] text-white/80">
        <span className="w-2 h-2 rounded-full bg-coral animate-ping"></span>
        <span>6 Official Destinations (Hover pin to view)</span>
      </div>
    </div>
  );
}
