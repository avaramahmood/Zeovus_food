import { useReveal } from '../hooks/useReveal'

export default function Reveal({ as: Tag = 'div', delay, className = '', children, ...rest }) {
  const ref = useReveal()
  const delayClass = delay ? `reveal-delay-${delay}` : ''

  return (
    <Tag ref={ref} className={`reveal ${delayClass} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
