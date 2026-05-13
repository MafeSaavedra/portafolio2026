import './Button.css'

/**
 * @param {object} props
 * @param {string} props.label
 * @param {string} [props.href]
 * @param {'primary'|'secondary'|'outline'} [props.variant]
 * @param {string} [props.target]
 * @param {string} [props.rel]
 * @param {boolean} [props.uniformWidth] — mismo ancho que el resto de CTAs (por defecto true)
 */
function Button({
  label,
  href = '#',
  variant = 'primary',
  target,
  rel,
  uniformWidth = true,
}) {
  const safeRel = target === '_blank' ? (rel ?? 'noopener noreferrer') : rel
  const uniformClass = uniformWidth ? ' btn--uniform' : ''

  return (
    <a
      className={`btn btn-${variant}${uniformClass}`.trim()}
      href={href}
      target={target}
      rel={safeRel}
    >
      {label}
    </a>
  )
}

/**
 * Contenedor para varios Button: reparten el mismo ancho en fila (flex).
 * Usar siempre que haya más de un botón en línea.
 */
function ButtonGroup({ as: Tag = 'div', className = '', children, ...rest }) {
  const groupClass = ['btn-group', className].filter(Boolean).join(' ')
  return (
    <Tag className={groupClass} {...rest}>
      {children}
    </Tag>
  )
}

export default Button
export { ButtonGroup }
