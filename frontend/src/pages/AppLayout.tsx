import { useEffect, useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom' // если у вас React Router 7, импорт из 'react-router'
import { Button, PixelFilters } from '../../pixelization/index'

const nav = [
  { to: '/home', label: 'Главная', icon: '/icons/home.svg' },
  { to: '/notes', label: 'Конспекты', icon: '/icons/notebook.svg' },
  { to: '/handwriting', label: 'Почерк', icon: '/icons/font.svg' },
] as const

type Props = {
  /** Розовая подпись под логотипом, например «главная» */
  subtitle: string
  children: ReactNode
}

/** Общая оболочка внутренних страниц. Шапка, кнопка меню и выезжающее меню слева. */
export default function AppLayout({ subtitle, children }: Props) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <PixelFilters />

      <div className="relative min-h-screen">
        <Button
          size="icon"
          aria-label="Открыть меню"
          aria-expanded={open}
          aria-controls="side-menu"
          className="fixed left-6 top-6 z-30 size-16 sm:left-12 sm:top-12"
          onClick={() => setOpen(true)}
        >
          <svg width="32" height="32" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8h22M3 14h22M3 20h22" />
          </svg>
        </Button>

        <header className="px-6 pt-8 text-center">
          <p className="font-chaos px-text text-6xl -m-2">Таймспект</p>
          <p className="font-chaos px-text text-accent text-4xl">{subtitle}</p>
        </header>

        <main className="mx-auto max-w-5xl px-6 pb-12 pt-10">{children}</main>
      </div>

      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-black/25" aria-hidden="true" onClick={() => setOpen(false)} />
          <aside id="side-menu" aria-label="Меню" className="fixed left-0 top-0 z-50 h-full w-80 max-w-[85vw] bg-white p-8">
            <div className="text-center">
              <p className="font-chaos px-text text-4xl">Таймспект</p>
              <p className="font-chaos px-text text-accent text-2xl -m-3">меню</p>
            </div>

            <nav className="mt-8">
              <ul className="grid gap-4">
                {nav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `px-btn flex w-full justify-start gap-4 px-5 no-underline ${isActive ? 'px-btn--solid' : ''}`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <img
                            src={item.icon}
                            alt=""
                            className={`size-8 ${isActive ? '[filter:invert(1)]' : ''}`}
                          />
                          <span className="px-text text-2xl">{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </>
      )}
    </>
  )
}
