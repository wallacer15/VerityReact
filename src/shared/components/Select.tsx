import clsx from 'clsx'
import { forwardRef, type ReactNode, type SelectHTMLAttributes } from 'react'

type Option = { value: string; label: string }

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & {
  id: string
  label: string
  error?: string
  options: Option[]
  placeholder?: string
  leftIcon?: ReactNode
  loading?: boolean
  wrapperClassName?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    id,
    label,
    error,
    options,
    placeholder = 'Selecione',
    leftIcon,
    loading,
    wrapperClassName,
    className,
    disabled,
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
        <select
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          disabled={disabled || loading}
          className={clsx('min-w-0', className)}
          {...props}
        >
          <option value="">{loading ? 'Carregando...' : placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
})
