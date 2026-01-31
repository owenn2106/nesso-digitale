import { type ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'outline' | 'outline-muted' | 'filled';
type ButtonShape = 'pill' | 'circle';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  shape?: ButtonShape;
  size?: ButtonSize;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  outline: 'border-2 border-blue text-blue bg-transparent hover:bg-blue/10',
  'outline-muted': 'border-2 border-gray-400 text-gray-500 bg-transparent hover:bg-gray-50',
  filled: 'bg-blue text-white hover:bg-blue-dark',
};

const pillSizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2 text-base',
  lg: 'px-8 py-3 text-lg',
};

const circleSizes: Record<ButtonSize, string> = {
  sm: 'p-2',
  md: 'p-3',
  lg: 'p-4',
};

export function Button({
  variant = 'outline',
  shape = 'pill',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2';

  const shapeStyles = shape === 'circle' ? 'rounded-full aspect-square' : 'rounded-full';

  const sizeStyles = shape === 'circle' ? circleSizes[size] : pillSizes[size];

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${shapeStyles} ${sizeStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
