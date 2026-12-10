import React from 'react';

interface PetalConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  spin: string;
  color: string;
}

const PETALS: PetalConfig[] = [
  { left: '6%', size: 13, duration: '15s', delay: '0s', drift: '42px', spin: '240deg', color: '#E8A598' },
  { left: '15%', size: 11, duration: '18s', delay: '2.5s', drift: '-34px', spin: '300deg', color: '#F2C17D' },
  { left: '24%', size: 14, duration: '16s', delay: '5s', drift: '28px', spin: '210deg', color: '#E29591' },
  { left: '34%', size: 10, duration: '19s', delay: '1.2s', drift: '-40px', spin: '320deg', color: '#F3D2A2' },
  { left: '46%', size: 12, duration: '14s', delay: '3.8s', drift: '36px', spin: '260deg', color: '#E8A598' },
  { left: '57%', size: 14, duration: '17s', delay: '0.6s', drift: '-26px', spin: '290deg', color: '#EFA99D' },
  { left: '68%', size: 11, duration: '20s', delay: '4.4s', drift: '44px', spin: '220deg', color: '#F2C17D' },
  { left: '78%', size: 13, duration: '15s', delay: '2.1s', drift: '-35px', spin: '270deg', color: '#E29591' },
  { left: '88%', size: 12, duration: '18s', delay: '6s', drift: '24px', spin: '310deg', color: '#F3D2A2' },
  { left: '94%', size: 10, duration: '16s', delay: '1.8s', drift: '-30px', spin: '250deg', color: '#E8A598' },
];

export const FallingPetals: React.FC<{ density?: 'normal' | 'subtle' }> = ({ density = 'normal' }) => {
  const items = density === 'subtle' ? PETALS.slice(0, 6) : PETALS;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {items.map((petal, index) => (
        <div
          key={index}
          className="animate-petal absolute -top-8"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              '--fall-duration': petal.duration,
              '--fall-delay': petal.delay,
              '--drift-x': petal.drift,
              '--spin-deg': petal.spin,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 24 24" className="w-full h-full opacity-75" fill="none">
            <path
              d="M12 2 C18 6 20 14 14 20 C10 22 6 19 5 14 C4 8 8 4 12 2 Z"
              fill={petal.color}
            />
          </svg>
        </div>
      ))}
    </div>
  );
};
