'use client';

import React from 'react';

interface AlertProps {
  type: 'error' | 'success' | 'warning' | 'info';
  children: React.ReactNode;
  className?: string;
}

export default function Alert({ type, children, className = '' }: AlertProps) {
  const baseClasses = 'px-4 py-3 rounded-md text-sm';
  
  const typeClasses = {
    error: 'bg-red-50 border border-red-200 text-red-600',
    success: 'bg-green-50 border border-green-200 text-green-600',
    warning: 'bg-yellow-50 border border-yellow-200 text-yellow-600',
    info: 'bg-blue-50 border border-blue-200 text-blue-600'
  };

  const classes = `${baseClasses} ${typeClasses[type]} ${className}`;

  return (
    <div className={classes}>
      {children}
    </div>
  );
}
