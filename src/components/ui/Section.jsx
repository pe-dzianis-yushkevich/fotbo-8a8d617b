import { cn } from '../../lib/cn.js'
import Container from './Container.jsx'

// Section shell: one tone per section so two identical blocks never touch.
const tones = {
  paper: 'bg-paper text-ink',
  surface: 'bg-surface text-ink',
  lilac: 'bg-lilac text-ink',
  ink: 'bg-ink text-paper',
  violet: 'bg-primary text-paper',
}

const spacings = {
  normal: 'py-16 lg:py-24',
  large: 'py-20 lg:py-32',
  compact: 'py-12 lg:py-16',
}

export default function Section({
  id,
  tone = 'paper',
  spacing = 'normal',
  className,
  containerClassName,
  bleed = false,
  children,
}) {
  const body = bleed ? children : <Container className={cn('relative', containerClassName)}>{children}</Container>

  return (
    <section
      id={id}
      className={cn('relative', tones[tone] || tones.paper, spacings[spacing] || spacings.normal, className)}
    >
      {body}
    </section>
  )
}
