import { useCallback, useRef, useState } from 'react'
import { logger } from '@/lib/logger'

export type ScannerState = 'idle' | 'scanning' | 'success' | 'error'

export function useScanner() {
  const [state, setState] = useState<ScannerState>('idle')
  const [lastCode, setLastCode] = useState<string | null>(null)
  const ref = useRef<HTMLVideoElement | null>(null)

  const start = useCallback(() => {
    setState('scanning')
    setLastCode(null)
    logger.debug('useScanner.start', {})
  }, [])

  const stop = useCallback(() => {
    setState('idle')
    logger.debug('useScanner.stop', {})
  }, [])

  const onDetect = useCallback((code: string) => {
    setLastCode(code)
    setState('success')
    logger.debug('useScanner.onDetect', { code })
  }, [])

  const setVideoRef = useCallback((el: HTMLVideoElement | null) => {
    ref.current = el
  }, [])

  const reset = useCallback(() => {
    setState('idle')
    setLastCode(null)
  }, [])

  return {
    state,
    lastCode,
    videoRef: ref,
    setVideoRef,
    start,
    stop,
    onDetect,
    reset,
  }
}
