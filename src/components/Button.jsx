import React from 'react';

export default function Button({ children, as = 'a', href = '#', className = '', ...props }) {
  const Comp = as;
  return (
    <Comp href={as === 'a' ? href : undefined} className={`btn ${className}`} {...props}>
      {children}
    </Comp>
  );
}
