import { useEffect, useState } from 'react'
import { PixelFilters, Text } from '../../pixelization/index'

const SPOKES = 12

// TODO сделать переход после кастомизации и 
// скрыть страницу из роутов, чтобы на
// нее нельзя было перейти просто так (на подумать)
export default function Loading() {
  const [dots, setDots] = useState(1)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDots((current) => (current % 3) + 1)
    }, 500)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <>
      <PixelFilters cell={5} />
      <main className="min-h-screen px-6 text-center">
        <header className="px-6 pt-8 text-center">
          <Text className="font-chaos text-6xl -m-2">Таймспект</Text>
          <Text className="font-chaos text-accent text-4xl">ожидание</Text>
        </header>

        <section aria-label="Идёт обработка" className="mt-24 flex flex-col items-center gap-8">
          <div className="relative size-56" role="img" aria-label="Загрузка">
            <div className="absolute inset-0 animate-[spin_2.5s_linear_infinite] motion-reduce:animate-none">
              {Array.from({ length: SPOKES }, (_, index) => (
                <span
                  key={index}
                  className="absolute inset-0"
                  style={{ transform: `rotate(${index * (360 / SPOKES)}deg)` }}
                >
                  <span
                    className="absolute left-1/2 top-1 h-8 w-4 -translate-x-1/2 bg-black"
                    style={{
                      opacity: 0.18 + (index / (SPOKES - 1)) * 0.82,
                      clipPath: 'polygon(12.5% 0, 87.5% 0, 87.5% 12.5%, 100% 12.5%, 100% 87.5%, 87.5% 87.5%, 87.5% 100%, 12.5% 100%, 12.5% 87.5%, 0 87.5%, 0 12.5%, 12.5% 12.5%)',
                    }}
                  />
                </span>
              ))}
            </div>
          </div>

          <Text aria-live="polite" className="m-0 text-3xl sm:text-4xl">
            Загружаем результат<span className="inline-block w-10 text-left">{'.'.repeat(dots)}</span>
          </Text>
        </section>
      </main>
    </>
  )
}
