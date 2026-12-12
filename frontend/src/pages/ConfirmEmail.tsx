import { useRef, useState, type ClipboardEvent, type FormEvent, type ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button, PixelBox, PixelFilters, Text } from '../../pixelization/index'

const CODE_LENGTH = 6

type Props = {
  onConfirm?: (code: string) => void
  onResend?: () => void
}

export default function ConfirmEmail({ onConfirm, onResend }: Props) {
  const [code, setCode] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [isCodeFocused, setIsCodeFocused] = useState(false)
  const [error, setError] = useState('')
  const codeInputRef = useRef<HTMLInputElement>(null)

  function focusAt(index: number) {
    const input = codeInputRef.current
    if (!input) return
    const position = Math.min(index, code.length)
    input.focus()
    input.setSelectionRange(position, position)
    setActiveIndex(Math.min(position, CODE_LENGTH - 1))
  }

  function updateCode(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const nextCode = input.value.replace(/\D/g, '').slice(0, CODE_LENGTH)
    const position = Math.min(input.selectionStart ?? nextCode.length, nextCode.length)
    setCode(nextCode)
    setActiveIndex(Math.min(position, CODE_LENGTH - 1))
    setError('')
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault()
    const input = event.currentTarget
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '')
    if (!pasted) return

    const start = input.selectionStart ?? code.length
    const end = input.selectionEnd ?? start
    const nextCode = pasted.length >= CODE_LENGTH
      ? pasted.slice(0, CODE_LENGTH)
      : `${code.slice(0, start)}${pasted}${code.slice(end)}`.slice(0, CODE_LENGTH)
    const nextPosition = pasted.length >= CODE_LENGTH
      ? nextCode.length
      : Math.min(start + pasted.length, nextCode.length)

    setCode(nextCode)
    setActiveIndex(Math.min(nextPosition, CODE_LENGTH - 1))
    setError('')
    requestAnimationFrame(() => input.setSelectionRange(nextPosition, nextPosition))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (code.length !== CODE_LENGTH) {
      setError('Введите все 6 цифр кода')
      focusAt(code.length)
      return
    }
    onConfirm?.(code)
  }

  return (
    <>
      <PixelFilters />

      <div className="relative min-h-screen px-6 pb-12">
        <Link
          to="/register"
          aria-label="Назад к регистрации"
          className="px-btn px-btn--solid px-btn--icon absolute left-6 top-6 z-10 size-16! min-h-0! p-0! sm:left-12 sm:top-12"
        >
          <img src="/icons/back.svg" width="32" height="32" alt="" />
        </Link>

        <header className="pt-8 text-center">
          <Text className="m-0 font-chaos text-6xl">Таймспект</Text>
          <Text className="m-0 mt-2 font-chaos text-accent text-2xl sm:text-3xl">
            Регистрация / подтверждение почты
          </Text>
        </header>

        <main className="mx-auto flex max-w-3xl flex-col items-center pt-10 text-center sm:pt-12">
          <div className="relative h-28 w-36 shrink-0">
            <img
              src="/icons/mail.svg"
              alt=""
              className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-36 max-w-none -translate-x-1/2 -translate-y-1/2 scale-[2.1] object-contain [image-rendering:pixelated]"
            />
          </div>

          <Text as="h1" className="m-0 mt-6 text-3xl sm:text-4xl">
            Проверьте почтовый ящик
          </Text>

          <form onSubmit={handleSubmit} className="mt-7 w-full">
            <div
              role="group"
              aria-label="Шестизначный код подтверждения"
              className="relative grid grid-cols-6 justify-center gap-2 sm:flex sm:gap-4"
              onClick={(event) => {
                if (event.target !== event.currentTarget) return
                focusAt(code.length)
              }}
            >
              {Array.from({ length: CODE_LENGTH }, (_, index) => (
                <PixelBox
                  as="div"
                  key={index}
                  aria-hidden="true"
                  onClick={() => focusAt(index)}
                  className={`flex h-24 w-full cursor-text items-center justify-center overflow-hidden [--px-radius:14px] sm:h-30 sm:w-24 ${isCodeFocused && activeIndex === index ? '[--px-edge-color:var(--px-accent)]' : ''}`}
                >
                  <span className="font-chaos text-5xl">{code[index] ?? ''}</span>
                </PixelBox>
              ))}
              <input
                ref={codeInputRef}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                aria-label="Код подтверждения из 6 цифр"
                maxLength={CODE_LENGTH}
                autoFocus
                value={code}
                onChange={updateCode}
                onPaste={handlePaste}
                onFocus={(event) => {
                  setIsCodeFocused(true)
                  setActiveIndex(Math.min(event.currentTarget.selectionStart ?? code.length, CODE_LENGTH - 1))
                }}
                onBlur={() => setIsCodeFocused(false)}
                onSelect={(event) => {
                  setActiveIndex(Math.min(event.currentTarget.selectionStart ?? code.length, CODE_LENGTH - 1))
                }}
                className="absolute h-px w-px opacity-0"
              />
            </div>

            {error && (
              <Text role="alert" tone="accent" className="m-0 mt-3 text-lg">
                {error}
              </Text>
            )}

            <div className="mx-auto mt-8 grid w-full max-w-2xl grid-cols-1 justify-items-center gap-3 sm:grid-cols-2">
              <Button type="button" onClick={onResend} className="w-full max-w-80 text-lg">
                Отправить еще раз
              </Button>
              <Button type="submit" variant="solid" className="w-full max-w-80 text-lg">
                Подтвердить
              </Button>
            </div>
          </form>

          <Text tone="muted" className="m-0 mt-6 max-w-2xl text-lg leading-6">
            Мы отправили письмо с кодом подтверждения на вашу почту
            <br className="hidden sm:block" /> Введите код ниже, чтобы завершить регистрацию
          </Text>
          <Text tone="muted" className="m-0 mt-3 max-w-xl text-lg leading-6">
            Если код не пришёл, проверьте папку «Спам» или запросите новый
          </Text>
        </main>
      </div>
    </>
  )
}
