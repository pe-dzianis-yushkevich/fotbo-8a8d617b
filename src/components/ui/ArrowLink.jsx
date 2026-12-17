import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn.js'

// Text link with an arrow that slides on hover — used for "all cases",
// "next project", service cross-links.
export default function ArrowLink({ to, href, children, dark = false, className, onClick }) {
  const classes = cn(
    'group inline-flex items-center gap-2 text-sm font-bold transition-colors',
    dark ? 'text-paper hover:text-lilac' : 'text-ink hover:text-primary',
    className,
  )
  const content = (
    <>
      <span className="link-rule">{children}</span>
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    )
  }

  return (
    <a href={href} className={classes} onClick={onClick}>
      {content}
    </a>
  )
}
