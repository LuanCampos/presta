import * as React from 'react'
import { cn } from '@/lib/utils'

type ScanViewProps = {
  placeholder?: string
  className?: string
}

export const ScanView: React.FC<ScanViewProps> = ({ placeholder = 'Aponte a câmera para o código de barras', className }) => {
  return (
    <div
      className={cn(
        'flex min-h-[200px] items-center justify-center rounded-lg border border-dashed bg-secondary/50 text-muted-foreground',
        className,
      )}
    >
      <p className="text-sm">{placeholder}</p>
    </div>
  )
}
