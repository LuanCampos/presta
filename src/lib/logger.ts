type LogLevel = 'debug' | 'info' | 'warn' | 'error'

function makeLogger(level: LogLevel) {
  const enabled = import.meta.env.DEV
  return (message: string, data?: Record<string, unknown>) => {
    if (!enabled) return
    const fn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.info
    if (data !== undefined) {
      fn(`[${level}]`, message, data)
    } else {
      fn(`[${level}]`, message)
    }
  }
}

export const logger = {
  debug: makeLogger('debug'),
  info: makeLogger('info'),
  warn: makeLogger('warn'),
  error: makeLogger('error'),
}
