import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn.js'

// Renders a <Link> (internal `to`), an <a> (external `href`) or a <button>.
// Never a dead element: pass onClick for real actions, to/href for navigation.
const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold transition-colors duration-200 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary: 'bg-primary text-paper hover:bg-primary-deep',
  dark: 'bg-ink text-paper hover:bg-graphite',
  outline: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper',
  light: 'bg-paper text-ink hover:bg-lilac',
  ghost: 'px-0 text-ink hover:text-primary',
}

const sizes = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-3.5 text-[15px] sm:px-7 sm:py-4 sm:text-base',
}

function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
      →
    </span>
  )
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  to,
  href,
  type = 'button',
  className,
  onClick,
  disabled,
  ...rest
}) {
  const classes = cn(
    base,
    variants[variant] || variants.primary,
    variant === 'ghost' ? '' : sizes[size] || sizes.md,
    className,
  )
  const content = (
    <>
      {children}
      {arrow ? <Arrow /> : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    const external = /^https?:/i.test(href)
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} {...rest}>
      {content}
    </button>
  )
}
