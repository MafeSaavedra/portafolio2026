import './Toast.css'

function ToastIcon() {
  return (
    <svg
      className="cv-toast__icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M8.25 12.25 11 15l4.75-5.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * @param {object} props
 * @param {boolean} props.visible
 * @param {string} props.message
 * @param {boolean} [props.multiline]
 */
function Toast({ visible, message, multiline = false }) {
  const classes = [
    'cv-toast',
    visible ? 'cv-toast--visible' : '',
    multiline ? 'cv-toast--multiline' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classes}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-hidden={!visible}
    >
      <ToastIcon />
      <span className="cv-toast__text">{message}</span>
    </div>
  )
}

export default Toast
