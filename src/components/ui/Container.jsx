import { cn } from '../../lib/cn.js'

// Single horizontal rhythm for the whole site: max 1240px, fluid gutters.
export default function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cn('mx-auto w-full max-w-[1240px] px-5 sm:px-8', className)} {...rest}>
      {children}
    </Tag>
  )
}
