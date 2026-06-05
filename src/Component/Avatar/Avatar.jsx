import React, { useState } from 'react';

const COLORS = [
  'bg-indigo-600',
  'bg-emerald-600',
  'bg-rose-600',
  'bg-sky-600',
  'bg-amber-600',
  'bg-violet-600',
];

function hashName(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) {
    h = (h * 31 + name.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function getInitials(name = '') {
  return name
    .replace(/^Dr\.?\s+/i, '')
    .split(' ')
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Avatar({ name = '', src, size = 'md', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = getInitials(name) || 'DR';
  const colorClass = COLORS[hashName(name) % COLORS.length];

  const sizeMap = {
    xs: 'w-8 h-8 text-xs',
    sm: 'w-10 h-10 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-20 h-20 text-2xl',
    xl: 'w-32 h-32 text-4xl',
    '2xl': 'w-40 h-40 text-5xl',
  };

  const sizeClass = sizeMap[size] || sizeMap.md;

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeClass} rounded-full object-cover ${className}`}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full ${colorClass} text-white flex items-center justify-center font-bold select-none ${className}`}
      title={name}
    >
      {initials}
    </div>
  );
}
