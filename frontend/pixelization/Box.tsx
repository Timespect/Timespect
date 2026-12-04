import type { ComponentPropsWithoutRef, ElementType } from 'react'
import { cn } from './cn'

type BoxProps<T extends ElementType> = {
  as?: T
  variant?: 'solid' | 'dashed'
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'variant'>

/** Контейнер с пиксельной рамкой. dashed для зон перетаскивания файлов. */
export function PixelBox<T extends ElementType = 'div'>({
  as,
  variant = 'solid',
  className,
  ...rest
}: BoxProps<T>) {
  const Tag: ElementType = as ?? 'div'
  return <Tag className={cn('px-box', variant === 'dashed' && 'px-box--dashed', className)} {...rest} />
}
