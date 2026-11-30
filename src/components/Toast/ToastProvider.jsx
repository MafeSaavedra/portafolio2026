import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import Toast from './Toast'
import { ToastContext } from './toastContext'

const DEFAULT_DURATION_MS = 3600

export function ToastProvider({ children }) {
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState('')
  const [multiline, setMultiline] = useState(false)
  const timerRef = useRef(null)

  const showToast = useCallback((msg, options) => {
    const opts =
      typeof options === 'number'
        ? { durationMs: options, multiline: false }
        : options && typeof options === 'object'
          ? {
              durationMs: options.durationMs ?? DEFAULT_DURATION_MS,
              multiline: Boolean(options.multiline),
            }
          : { durationMs: DEFAULT_DURATION_MS, multiline: false }

    setMessage(msg)
    setMultiline(opts.multiline)
    setVisible(true)
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setVisible(false)
      timerRef.current = null
    }, opts.durationMs)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Toast visible={visible} message={message} multiline={multiline} />
    </ToastContext.Provider>
  )
}
