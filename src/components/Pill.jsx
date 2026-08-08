import { Link } from "react-router-dom";

const VARIANTS = {
  primary: "bg-forest text-cream hover:bg-forest-2 shadow-card",
  gold: "bg-gold text-white hover:brightness-95 shadow-card",
  outline: "bg-transparent text-forest border border-forest/25 hover:border-forest hover:bg-forest-soft",
  ghost: "bg-forest-soft text-forest hover:bg-cream-deep",
  white: "bg-white text-forest hover:bg-cream-deep shadow-card",
};

const SIZES = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-[15px]",
  lg: "px-8 py-4 text-base",
};

export default function Pill({
  children,
  as = "button",
  to,
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconRight,
  className = "",
  ...rest
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  const content = (
    <>
      {Icon && !iconRight && <Icon size={17} strokeWidth={2} />}
      <span>{children}</span>
      {Icon && iconRight && <Icon size={17} strokeWidth={2} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  );
}
