import { forwardRef, useId, type InputHTMLAttributes } from 'react'
import { cn } from './cn'

export type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  labelStyle?: React.CSSProperties
}

/** Подпись + input. label связан с input через htmlFor автоматически. */
export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, id, labelStyle, className, ...rest },
  ref,
) {
  const autoId = useId()
  const inputId = id ?? autoId
  return (
    <div className={cn('px-field', className)}>
      {label && (
        <label 
        htmlFor={inputId} 
        className="px-text px-field__label" 
        style={{ fontSize: '1.25rem' }}>
          {label}
        </label>
      )}
      <span className="px-field__box">
        <input ref={ref} id={inputId} className="px-text px-field__input" {...rest} />
      </span>
    </div>
  )
})
