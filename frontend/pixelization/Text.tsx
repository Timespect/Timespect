import type { ComponentPropsWithoutRef, ElementType } from 'react'
import { cn } from './cn'

type TextProps<T extends ElementType> = {
  as?: T
  tone?: 'ink' | 'muted' | 'accent'
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'tone'>

/** Любой текстовый тег с пиксельным видом. <Text as="label" htmlFor="x"> работает как обычный label. */
export function Text<T extends ElementType = 'p'>({
  as,
  tone = 'ink',
  className,
  ...rest
}: TextProps<T>) {
  const Tag: ElementType = as ?? 'p'
  return <Tag className={cn('px-text', `px-tone-${tone}`, className)} {...rest} />
}

type HeadingProps = {
  level?: 1 | 2 | 3
  tone?: 'ink' | 'muted' | 'accent'
} & Omit<ComponentPropsWithoutRef<'h1'>, 'color'>

/** h1, h2 или h3 по level. Размеры лежат в pixel.css (px-h1, px-h2, px-h3). */
export function Heading({ level = 1, tone = 'ink', className, ...rest }: HeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3'
  return <Tag className={cn('px-text', `px-tone-${tone}`, `px-h${level}`, className)} {...rest} />
}
