import { useState,  } from 'react'
import { Button, Field, PixelBox, PixelFilters, Text } from '../../pixelization/index'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const [error, setError] = useState('')
  const navigate = useNavigate()

  return (
    <>
      <PixelFilters />

      <Link
        to="/"
        aria-label="Назад"
        className="px-btn px-btn--solid px-btn--icon absolute left-6 top-6 z-10 size-16! min-h-0! p-0! sm:left-12 sm:top-12"
      >
        <img src="/icons/back.svg" width="32" height="32" alt="" />
      </Link>

      <main className="mx-auto max-w-4xl p-8 text-center">
        <Text className="font-chaos text-6xl -m-2">Таймспект</Text>
        <Text className="font-chaos text-accent text-4xl">регистрация</Text>

        <PixelBox
          as="form"
          className="mt-12 grid gap-8 px-9 py-8 text-left md:grid-cols-[1fr_auto]"
          onSubmit={(e) => {
            e.preventDefault()
            navigate('/register/confirm')
          }}
        >
          <div className="grid gap-4">
            <Field label="Придумайте юзернейм" name="username" autoComplete="username" required />
            <Field label="Введите почту" name="email" type="email" autoComplete="email" required />
            <Field
              label="Придумайте пароль"
              name="password"
              type="password"
              autoComplete="new-password"
              required
            />
            <Field
              label="Подтвердите пароль"
              name="passwordConfirm"
              type="password"
              autoComplete="new-password"
              required
            />
            {error && (
              <Text tone="accent" role="alert">
                {error}
              </Text>
            )}
          </div>

          <div className="flex flex-col items-center justify-end gap-6">
            <img src="../../public/landing/clippy.png" alt="Клиппи" className="w-48" />
            <Button type="submit" variant="solid" className="min-w-65 text-xl">
              Далее
            </Button>
          </div>
        </PixelBox>
      </main>
    </>
  )
}
