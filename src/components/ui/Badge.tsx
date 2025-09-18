import React from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary' | 'accent' | 'secondary';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  dot = false,
  className
}) => {
  const variantClasses = {
    default: 'bg-secondary-100 text-secondary-800 border border-secondary-200',
    primary: 'bg-primary-100 text-primary-800 border border-primary-200',
    secondary: 'bg-secondary-200 text-secondary-800 border border-secondary-300',
    accent: 'bg-accent-100 text-accent-800 border border-accent-200',
    success: 'bg-success-100 text-success-800 border border-success-200',
    warning: 'bg-warning-100 text-warning-800 border border-warning-200',
    error: 'bg-error-100 text-error-800 border border-error-200',
    info: 'bg-primary-50 text-primary-700 border border-primary-200'
  };

  const sizeClasses = {
    xs: 'px-1.5 py-0.5 text-xs',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <span className={clsx(
      'inline-flex items-center font-medium rounded-full transition-all duration-200 hover:scale-105',
      variantClasses[variant],
      sizeClasses[size],
      className
    )}>
      {dot && (
        <div className={clsx(
          'w-1.5 h-1.5 rounded-full mr-1.5',
          variant === 'default' && 'bg-secondary-500',
          variant === 'primary' && 'bg-primary-500',
          variant === 'secondary' && 'bg-secondary-500',
          variant === 'accent' && 'bg-accent-500',
          variant === 'success' && 'bg-success-500',
          variant === 'warning' && 'bg-warning-500',
          variant === 'error' && 'bg-error-500',
          variant === 'info' && 'bg-primary-500'
        )} />
      )}
      {children}
    </span>
  );
};