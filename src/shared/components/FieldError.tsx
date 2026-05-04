import { AlertCircle } from 'lucide-react'

type FieldErrorProps = {
  id: string
  message?: string
}

export function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null
  return (
    <p
      id={id}
      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
      role="alert"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
      <span>{message}</span>
    </p>
  )
}
