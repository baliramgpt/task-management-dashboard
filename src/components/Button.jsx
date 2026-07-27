import styles from './Button.module.css'

/**
 * Shared button so the base styling lives in one module instead of being
 * duplicated by every component that renders a button.
 */
export function Button({ variant = 'default', type = 'button', className = '', ...rest }) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ')
  return <button type={type} className={classes} {...rest} />
}
