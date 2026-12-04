type Props = {
  /** Размер "пикселя" рамки в px, только нечётное число (3, 5, 7) */
  cell?: number
  /** Размытие краёв букв, 0 выключает */
  textBlur?: number
  /** Размытие перед пикселизацией рамки, даёт серые полутона на ступеньках */
  edgeBlur?: number
}

/** Монтируется один раз в корне приложения. Сам ничего не рисует. */
export function PixelFilters({ cell = 3, textBlur = 0.35, edgeBlur = 0.6 }: Props) {
  const r = Math.max(0, Math.floor((cell - 1) / 2))
  const size = r * 2 + 1
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: 'absolute', pointerEvents: 'none' }}
    >
      <defs>
        {/* Рамки и заливки. Квантование на клетки size x size после лёгкого размытия */}
        <filter
          id="px-border"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceGraphic" stdDeviation={edgeBlur} result="soft" />
          <feFlood x={r} y={r} width="1" height="1" />
          <feComposite width={size} height={size} />
          <feTile result="grid" />
          <feComposite in="soft" in2="grid" operator="in" />
          <feMorphology operator="dilate" radius={r} />
        </filter>

        {/* Текст. Лёгкое размытие и подтяжка контраста, чтобы буквы не бледнели */}
        <filter id="px-text" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={textBlur} result="soft" />
          <feComponentTransfer in="soft">
            <feFuncA type="gamma" amplitude="1.5" exponent="1" offset="0" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  )
}
