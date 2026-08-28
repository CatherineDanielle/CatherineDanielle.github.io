import useReveal from '../hooks/useReveal'

/** Wraps any block in the standard entrance. */
export default function Reveal({ delay = 0, as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, shown, style] = useReveal(delay)
  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? ' in' : ''}${className ? ' ' + className : ''}`}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
