'use client';

import React from 'react';

export default function GlassCube3D({
  size = 60,
  top,
  left,
  right,
  bottom,
  duration = 18,
  delay = 0,
  className = '',
  style = {},
}) {
  const half = size / 2;

  const containerStyle = {
    position: 'absolute',
    top,
    left,
    right,
    bottom,
    width: `${size}px`,
    height: `${size}px`,
    perspective: '1200px',
    zIndex: 15,
    pointerEvents: 'none',
    ...style,
  };

  return (
    <div style={containerStyle} className={`select-none ${className}`}>
      <div
        className="glass-cube-wrapper"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          position: 'relative',
          transformStyle: 'preserve-3d',
          animation: `floatAndSpinCube ${duration}s infinite linear ${delay}s`,
        }}
      >
        {/* Front Face */}
        <div
          className="glass-cube-face"
          style={{ transform: `rotateY(0deg) translateZ(${half}px)` }}
        />
        {/* Back Face */}
        <div
          className="glass-cube-face"
          style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
        />
        {/* Right Face */}
        <div
          className="glass-cube-face"
          style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
        />
        {/* Left Face */}
        <div
          className="glass-cube-face"
          style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
        />
        {/* Top Face */}
        <div
          className="glass-cube-face"
          style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
        />
        {/* Bottom Face */}
        <div
          className="glass-cube-face"
          style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
        />

        {/* Diagonal Specular Flare */}
        <div
          className="absolute inset-[15%] rounded-sm pointer-events-none opacity-60"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.45) 0%, transparent 55%)',
            transform: 'rotateX(45deg) rotateY(45deg)',
          }}
        />
      </div>
    </div>
  );
}
