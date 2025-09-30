import React from 'react';

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-xl shadow-lg ${className}`}>
      {children}
    </div>
  );
}

