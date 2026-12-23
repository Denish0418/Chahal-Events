import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-[#D4AF37] text-[#0B0D12] font-semibold border border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20 hover:bg-[#E5C76B] hover:border-[#E5C76B] hover:shadow-[#D4AF37]/30',
  secondary:
    'bg-white/[0.06] text-[#F8FAFC] font-medium border border-white/15 backdrop-blur-md hover:bg-white/[0.12] hover:border-[#D4AF37]/50 hover:text-[#F8FAFC]',
  ghost:
    'bg-transparent text-[#94A3B8] font-medium border border-transparent hover:text-[#E5C76B] hover:bg-white/[0.04]',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3.5 text-sm sm:text-base rounded-xl gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${
    VARIANTS[variant] || VARIANTS.primary
  } ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
