import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from './cn'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'outline'
  size?: 'md' | 'icon'
}

/**
 * Настоящий <button>. Все нативные пропсы (onClick, type, disabled, form,
 * aria-*) прокидываются как есть. Для выбранного состояния в группах
 * (A5 / A4, PNG / JPG) достаточно aria-pressed={true}.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'outline', size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn('px-btn', `px-btn--${variant}`, size === 'icon' && 'px-btn--icon', className)}
      {...rest}
    >
      <span className="px-text [font-size:inherit]!">{children}</span>
    </button>
  )
})
