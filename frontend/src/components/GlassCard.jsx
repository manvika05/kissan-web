import React from 'react';

export default function GlassCard({ children, className = '' }) {
  // Using the skeuo-box / login-box stylings from style.css which are now glassmorphic
  return (
    <div className={`skeuo-box ${className}`}>
      {children}
    </div>
  );
}
