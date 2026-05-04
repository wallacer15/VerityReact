import clsx from 'clsx'
import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  id: string
  label: string
  error?: string
  leftIcon?: ReactNode
  wrapperClassName?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    error,
    leftIcon,
    wrapperClassName,
    className,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const errorId = `${id}-error`
  const describedBy =
    [ariaDescribedBy, error ? errorId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className={clsx('w-full', wrapperClassName)}>
      <label htmlFor={id} className="input-label">
        {label}
      </label>
      <div className={clsx('input-base', error && 'invalid')}>
        {leftIcon ? <span className="shrink-0 text-slate-400">{leftIcon}</span> : null}
        <input
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={clsx('min-w-0', className)}
          {...props}
        />
      </div>
    </div>
  )
})
