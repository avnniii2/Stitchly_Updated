import React from 'react';

export const Card = ({
  children,
  className = '',
  variant = 'default', // 'default', 'glass', 'blush', 'mint', 'sky', 'stitch'
  interactive = false,
  onClick,
  ...props
}) => {
  const variantStyles = {
    default: 'bg-white border border-plum/10 shadow-sm',
    glass: 'bg-white border border-plum/10 shadow-sm',
    blush: 'bg-[#FFF5F7] border border-blush shadow-sm',
    mint: 'bg-[#F4FBF7] border border-mint shadow-sm',
    sky: 'bg-[#F4F9FE] border border-sky shadow-sm',
    stitch: 'bg-white border border-dashed border-rose-deep/40 shadow-sm',
  };

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-6 transition-colors duration-200 ${variantStyles[variant] || variantStyles.default} ${
        interactive ? 'cursor-pointer hover:border-rose-deep/40 hover:shadow-md' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
